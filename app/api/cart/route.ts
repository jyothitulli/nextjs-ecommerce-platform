// app/api/cart/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { prisma } from '@/lib/prisma'

// Helper to get cart from cookies
function getCartFromCookie() {
  try {
    const cartCookie = cookies().get('cart')
    if (cartCookie?.value) {
      return JSON.parse(cartCookie.value)
    }
  } catch (error) {
    console.error('Error parsing cart cookie:', error)
  }
  return { items: [] }
}

// GET /api/cart
export async function GET() {
  try {
    const cart = getCartFromCookie()
    const items = cart.items || []
    
    const total = items.reduce((sum: number, item: any) => 
      sum + (item.price * item.quantity), 0
    )
    const itemCount = items.reduce((count: number, item: any) => 
      count + item.quantity, 0
    )

    console.log('GET cart response:', { items, total, itemCount })
    
    return NextResponse.json({ items, total, itemCount })
  } catch (error) {
    console.error('Error in GET /api/cart:', error)
    return NextResponse.json(
      { error: 'Failed to get cart', items: [], total: 0, itemCount: 0 },
      { status: 500 }
    )
  }
}

// POST /api/cart
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    console.log('POST /api/cart received:', body)
    
    const { productId, quantity = 1 } = body
    
    if (!productId) {
      return NextResponse.json(
        { error: 'Product ID is required' },
        { status: 400 }
      )
    }

    // Get product details
    const product = await prisma.product.findUnique({
      where: { id: productId }
    })

    console.log('Found product:', product)

    if (!product) {
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      )
    }

    if (product.stock < quantity) {
      return NextResponse.json(
        { error: 'Insufficient stock' },
        { status: 400 }
      )
    }

    // Get current cart
    const cart = getCartFromCookie()
    const items = cart.items || []

    // Check if product already in cart
    const existingItemIndex = items.findIndex(
      (item: any) => item.productId === productId
    )

    if (existingItemIndex >= 0) {
      items[existingItemIndex].quantity += quantity
    } else {
      items.push({
        id: product.id,
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity,
        image: product.images?.[0] || null
      })
    }

    // Save to cookie
    const updatedCart = { items }
    cookies().set('cart', JSON.stringify(updatedCart), {
      maxAge: 60 * 60 * 24 * 7,
      path: '/',
      httpOnly: false, // Allow client-side access
      sameSite: 'lax'
    })

    // Calculate totals
    const total = items.reduce((sum: number, item: any) => 
      sum + (item.price * item.quantity), 0
    )
    const itemCount = items.reduce((count: number, item: any) => 
      count + item.quantity, 0
    )

    console.log('POST response:', { items, total, itemCount })

    return NextResponse.json({ items, total, itemCount })
  } catch (error) {
    console.error('Error in POST /api/cart:', error)
    return NextResponse.json(
      { error: 'Failed to add to cart' },
      { status: 500 }
    )
  }
}

// DELETE /api/cart
export async function DELETE(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}))
    const { productId } = body
    
    const cart = getCartFromCookie()
    let items = cart.items || []

    if (productId) {
      items = items.filter((item: any) => item.productId !== productId)
    } else {
      items = []
    }

    const updatedCart = { items }
    cookies().set('cart', JSON.stringify(updatedCart), {
      maxAge: 60 * 60 * 24 * 7,
      path: '/',
      httpOnly: false,
      sameSite: 'lax'
    })

    return NextResponse.json({ success: true, items })
  } catch (error) {
    console.error('Error in DELETE /api/cart:', error)
    return NextResponse.json(
      { error: 'Failed to remove from cart' },
      { status: 500 }
    )
  }
}