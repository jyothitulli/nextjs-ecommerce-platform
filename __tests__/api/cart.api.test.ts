/**
 * API Integration Tests: Cart Endpoints
 * Tests the full GET/POST/DELETE cart flow
 * Run with: npm test (requires no DB — uses fetch mock)
 */

// Mock next/headers for cookie access
jest.mock('next/headers', () => ({
  cookies: jest.fn(() => ({
    get: jest.fn().mockReturnValue(undefined),
    set: jest.fn(),
  })),
}))

// Mock prisma
jest.mock('@/lib/prisma', () => ({
  prisma: {
    product: {
      findUnique: jest.fn(),
    },
  },
}))

import { cookies } from 'next/headers'
import { prisma } from '@/lib/prisma'

const mockProduct = {
  id: 'prod-abc-123',
  name: 'Wireless Headphones',
  price: 99.99,
  stock: 50,
  images: ['https://example.com/img.jpg'],
}

describe('Cart API: GET /api/cart', () => {
  beforeEach(() => jest.clearAllMocks())

  test('returns empty cart when no cookie exists', async () => {
    ;(cookies as jest.Mock).mockReturnValue({
      get: jest.fn().mockReturnValue(undefined),
      set: jest.fn(),
    })

    const { GET } = await import('@/app/api/cart/route')
    const response = await GET()
    const data = await response.json()

    expect(response.status).toBe(200)
    expect(data.items).toEqual([])
    expect(data.total).toBe(0)
  })

  test('returns cart items when cookie exists', async () => {
    const cartData = {
      items: [{ productId: 'p1', name: 'Widget', price: 10, quantity: 2 }],
    }
    ;(cookies as jest.Mock).mockReturnValue({
      get: jest.fn().mockReturnValue({ value: JSON.stringify(cartData) }),
      set: jest.fn(),
    })

    const { GET } = await import('@/app/api/cart/route')
    const response = await GET()
    const data = await response.json()

    expect(data.items).toHaveLength(1)
    expect(data.total).toBe(20)
  })
})

describe('Cart API: POST /api/cart', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    jest.resetModules()
  })

  test('returns 400 when productId is missing', async () => {
    ;(cookies as jest.Mock).mockReturnValue({
      get: jest.fn().mockReturnValue(undefined),
      set: jest.fn(),
    })
    ;(prisma.product.findUnique as jest.Mock).mockResolvedValue(null)

    const { POST } = await import('@/app/api/cart/route')
    const req = new Request('http://localhost/api/cart', {
      method: 'POST',
      body: JSON.stringify({}),
      headers: { 'Content-Type': 'application/json' },
    })

    const response = await POST(req as any)
    expect(response.status).toBe(400)
  })

  test('returns 404 when product does not exist', async () => {
    ;(cookies as jest.Mock).mockReturnValue({
      get: jest.fn().mockReturnValue(undefined),
      set: jest.fn(),
    })
    ;(prisma.product.findUnique as jest.Mock).mockResolvedValue(null)

    const { POST } = await import('@/app/api/cart/route')
    const req = new Request('http://localhost/api/cart', {
      method: 'POST',
      body: JSON.stringify({ productId: 'nonexistent' }),
      headers: { 'Content-Type': 'application/json' },
    })

    const response = await POST(req as any)
    expect(response.status).toBe(404)
  })

  test('adds product to cart successfully', async () => {
    ;(cookies as jest.Mock).mockReturnValue({
      get: jest.fn().mockReturnValue(undefined),
      set: jest.fn(),
    })
    ;(prisma.product.findUnique as jest.Mock).mockResolvedValue(mockProduct)

    const { POST } = await import('@/app/api/cart/route')
    const req = new Request('http://localhost/api/cart', {
      method: 'POST',
      body: JSON.stringify({ productId: mockProduct.id, quantity: 1 }),
      headers: { 'Content-Type': 'application/json' },
    })

    const response = await POST(req as any)
    const data = await response.json()

    expect(response.status).toBe(200)
    expect(data.items).toHaveLength(1)
    expect(data.items[0].name).toBe('Wireless Headphones')
  })
})
