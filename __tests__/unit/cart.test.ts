/**
 * Unit Tests: Cart Logic
 * Tests the cart calculation functions in isolation
 */

interface CartItem {
  productId: string
  name: string
  price: number
  quantity: number
}

// Pure functions extracted from cart logic
function calculateTotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0)
}

function calculateItemCount(items: CartItem[]): number {
  return items.reduce((count, item) => count + item.quantity, 0)
}

function addOrUpdateItem(items: CartItem[], newItem: CartItem): CartItem[] {
  const existingIndex = items.findIndex(i => i.productId === newItem.productId)
  if (existingIndex >= 0) {
    const updated = [...items]
    updated[existingIndex] = {
      ...updated[existingIndex],
      quantity: updated[existingIndex].quantity + newItem.quantity,
    }
    return updated
  }
  return [...items, newItem]
}

function removeItem(items: CartItem[], productId: string): CartItem[] {
  return items.filter(i => i.productId !== productId)
}

// ─── Tests ────────────────────────────────────────────────────────────────────

describe('Cart: calculateTotal', () => {
  test('returns 0 for empty cart', () => {
    expect(calculateTotal([])).toBe(0)
  })

  test('calculates total for single item', () => {
    const items = [{ productId: 'p1', name: 'Widget', price: 10.00, quantity: 2 }]
    expect(calculateTotal(items)).toBe(20.00)
  })

  test('calculates total for multiple items', () => {
    const items = [
      { productId: 'p1', name: 'Widget', price: 10.00, quantity: 2 },
      { productId: 'p2', name: 'Gadget', price: 25.50, quantity: 1 },
    ]
    expect(calculateTotal(items)).toBeCloseTo(45.50)
  })

  test('handles decimal prices correctly', () => {
    const items = [{ productId: 'p1', name: 'Item', price: 99.99, quantity: 3 }]
    expect(calculateTotal(items)).toBeCloseTo(299.97)
  })
})

describe('Cart: calculateItemCount', () => {
  test('returns 0 for empty cart', () => {
    expect(calculateItemCount([])).toBe(0)
  })

  test('counts single item', () => {
    const items = [{ productId: 'p1', name: 'Widget', price: 10, quantity: 3 }]
    expect(calculateItemCount(items)).toBe(3)
  })

  test('sums quantities across multiple items', () => {
    const items = [
      { productId: 'p1', name: 'Widget', price: 10, quantity: 2 },
      { productId: 'p2', name: 'Gadget', price: 20, quantity: 5 },
    ]
    expect(calculateItemCount(items)).toBe(7)
  })
})

describe('Cart: addOrUpdateItem', () => {
  test('adds new item to empty cart', () => {
    const result = addOrUpdateItem([], { productId: 'p1', name: 'Widget', price: 10, quantity: 1 })
    expect(result).toHaveLength(1)
    expect(result[0].productId).toBe('p1')
  })

  test('adds new item to existing cart', () => {
    const items = [{ productId: 'p1', name: 'Widget', price: 10, quantity: 1 }]
    const result = addOrUpdateItem(items, { productId: 'p2', name: 'Gadget', price: 20, quantity: 1 })
    expect(result).toHaveLength(2)
  })

  test('increments quantity for existing item', () => {
    const items = [{ productId: 'p1', name: 'Widget', price: 10, quantity: 2 }]
    const result = addOrUpdateItem(items, { productId: 'p1', name: 'Widget', price: 10, quantity: 3 })
    expect(result).toHaveLength(1)
    expect(result[0].quantity).toBe(5)
  })

  test('does not mutate original array', () => {
    const items = [{ productId: 'p1', name: 'Widget', price: 10, quantity: 1 }]
    addOrUpdateItem(items, { productId: 'p2', name: 'Gadget', price: 20, quantity: 1 })
    expect(items).toHaveLength(1)
  })
})

describe('Cart: removeItem', () => {
  test('removes item by productId', () => {
    const items = [
      { productId: 'p1', name: 'Widget', price: 10, quantity: 1 },
      { productId: 'p2', name: 'Gadget', price: 20, quantity: 1 },
    ]
    const result = removeItem(items, 'p1')
    expect(result).toHaveLength(1)
    expect(result[0].productId).toBe('p2')
  })

  test('returns empty array when removing last item', () => {
    const items = [{ productId: 'p1', name: 'Widget', price: 10, quantity: 1 }]
    expect(removeItem(items, 'p1')).toHaveLength(0)
  })

  test('returns same array if item not found', () => {
    const items = [{ productId: 'p1', name: 'Widget', price: 10, quantity: 1 }]
    expect(removeItem(items, 'p99')).toHaveLength(1)
  })
})
