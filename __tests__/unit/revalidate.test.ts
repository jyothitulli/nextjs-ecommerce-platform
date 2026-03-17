/**
 * Unit Tests: Revalidation API Logic
 * Tests secret validation and tag handling
 */

// Simulate the revalidate route logic
function validateRevalidateRequest(
  secret: string | null,
  tag: string | null,
  expectedSecret: string
): { status: number; body: object } {
  if (secret !== expectedSecret) {
    return { status: 401, body: { message: 'Invalid secret' } }
  }
  if (!tag) {
    return { status: 400, body: { message: 'Missing tag param' } }
  }
  return { status: 200, body: { revalidated: true } }
}

describe('Revalidation API: validateRevalidateRequest', () => {
  const VALID_SECRET = 'test-secret-123'

  test('returns 401 for wrong secret', () => {
    const result = validateRevalidateRequest('wrong-secret', 'products', VALID_SECRET)
    expect(result.status).toBe(401)
  })

  test('returns 401 for missing secret', () => {
    const result = validateRevalidateRequest(null, 'products', VALID_SECRET)
    expect(result.status).toBe(401)
  })

  test('returns 400 when tag is missing', () => {
    const result = validateRevalidateRequest(VALID_SECRET, null, VALID_SECRET)
    expect(result.status).toBe(400)
  })

  test('returns 400 when tag is empty string', () => {
    const result = validateRevalidateRequest(VALID_SECRET, '', VALID_SECRET)
    expect(result.status).toBe(400)
  })

  test('returns 200 with valid secret and tag', () => {
    const result = validateRevalidateRequest(VALID_SECRET, 'products', VALID_SECRET)
    expect(result.status).toBe(200)
    expect(result.body).toHaveProperty('revalidated', true)
  })

  test('accepts any valid tag string', () => {
    const tags = ['products', 'product-123', 'orders', 'users']
    tags.forEach(tag => {
      const result = validateRevalidateRequest(VALID_SECRET, tag, VALID_SECRET)
      expect(result.status).toBe(200)
    })
  })
})
