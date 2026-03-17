/**
 * Unit Tests: Stripe/Checkout Logic
 * Tests cart-to-Stripe line item transformation
 */

interface CartItem {
  productId: string
  name: string
  price: number
  quantity: number
  image?: string
}

interface StripeLineItem {
  price_data: {
    currency: string
    product_data: { name: string; images: string[] }
    unit_amount: number
  }
  quantity: number
}

// Pure function from checkout route
function buildLineItems(items: CartItem[]): StripeLineItem[] {
  return items.map(item => ({
    price_data: {
      currency: 'usd',
      product_data: {
        name: item.name,
        images: item.image ? [item.image] : [],
      },
      unit_amount: Math.round(item.price * 100),
    },
    quantity: item.quantity,
  }))
}

describe('Stripe: buildLineItems', () => {
  test('converts cart item to Stripe line item format', () => {
    const items = [{ productId: 'p1', name: 'Headphones', price: 99.99, quantity: 1 }]
    const result = buildLineItems(items)
    expect(result[0].price_data.currency).toBe('usd')
    expect(result[0].price_data.product_data.name).toBe('Headphones')
    expect(result[0].quantity).toBe(1)
  })

  test('converts price to cents (unit_amount)', () => {
    const items = [{ productId: 'p1', name: 'Item', price: 29.99, quantity: 1 }]
    const result = buildLineItems(items)
    expect(result[0].price_data.unit_amount).toBe(2999)
  })

  test('rounds price correctly to avoid floating point issues', () => {
    const items = [{ productId: 'p1', name: 'Item', price: 10.555, quantity: 1 }]
    const result = buildLineItems(items)
    expect(result[0].price_data.unit_amount).toBe(1056)
  })

  test('includes image when provided', () => {
    const items = [{
      productId: 'p1', name: 'Item', price: 10, quantity: 1,
      image: 'https://example.com/img.jpg'
    }]
    const result = buildLineItems(items)
    expect(result[0].price_data.product_data.images).toEqual(['https://example.com/img.jpg'])
  })

  test('uses empty images array when no image provided', () => {
    const items = [{ productId: 'p1', name: 'Item', price: 10, quantity: 1 }]
    const result = buildLineItems(items)
    expect(result[0].price_data.product_data.images).toEqual([])
  })

  test('handles multiple items', () => {
    const items = [
      { productId: 'p1', name: 'A', price: 10, quantity: 2 },
      { productId: 'p2', name: 'B', price: 20, quantity: 1 },
    ]
    const result = buildLineItems(items)
    expect(result).toHaveLength(2)
    expect(result[1].price_data.product_data.name).toBe('B')
  })

  test('returns empty array for empty cart', () => {
    expect(buildLineItems([])).toEqual([])
  })
})
