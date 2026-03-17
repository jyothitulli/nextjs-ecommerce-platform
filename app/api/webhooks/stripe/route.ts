import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'
import { prisma } from '@/lib/prisma'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2023-10-16',
})

export async function POST(request: NextRequest) {
  const body = await request.text()
  const sig = request.headers.get('stripe-signature')!

  let event: Stripe.Event

  try {
    event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET!)
  } catch (err: any) {
    console.error('Webhook signature verification failed:', err.message)
    return new NextResponse(`Webhook Error: ${err.message}`, { status: 400 })
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session

    try {
      const cartItems = JSON.parse(session.metadata?.cartItems || '[]')

      // Find or create guest user
      let user = await prisma.user.findFirst({
        where: { email: session.customer_details?.email || 'guest@example.com' }
      })

      if (!user) {
        user = await prisma.user.create({
          data: {
            email: session.customer_details?.email || `guest_${Date.now()}@example.com`,
            password: 'stripe-guest',
            name: session.customer_details?.name || 'Guest',
          }
        })
      }

      // Create order
      const order = await prisma.order.create({
        data: {
          userId: user.id,
          total: (session.amount_total || 0) / 100,
          status: 'COMPLETED',
          stripePaymentIntentId: session.payment_intent as string,
          items: {
            create: await Promise.all(
              cartItems.map(async (item: any) => {
                const product = await prisma.product.findUnique({
                  where: { id: item.productId }
                })
                return {
                  productId: item.productId,
                  quantity: item.quantity,
                  price: item.price,
                }
              })
            )
          }
        }
      })

      console.log('Order created:', order.id)
    } catch (error) {
      console.error('Error creating order:', error)
      return new NextResponse('Error creating order', { status: 500 })
    }
  }

  return NextResponse.json({ received: true })
}
