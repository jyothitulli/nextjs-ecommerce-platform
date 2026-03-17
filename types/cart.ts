// types/cart.ts

export interface CartItem {
  id: string
  productId: string
  name: string
  price: number
  quantity: number
  image?: string | null
}

export interface Cart {
  items: CartItem[]
  total: number
  itemCount: number
}

export interface CartContextType {
  items: CartItem[]
  total: number
  itemCount: number
  addToCart: (productId: string, quantity?: number) => Promise<void>
  removeFromCart: (productId: string) => Promise<void>
  updateQuantity: (productId: string, quantity: number) => Promise<void>
  clearCart: () => Promise<void>
  isLoading: boolean
}