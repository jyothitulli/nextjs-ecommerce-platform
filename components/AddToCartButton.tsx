// components/AddToCartButton.tsx
'use client'

import { useState } from 'react'
import { useCart } from '@/context/CartContext'

interface AddToCartButtonProps {
  productId: string
  stock: number
}

export default function AddToCartButton({ productId, stock }: AddToCartButtonProps) {
  const [quantity, setQuantity] = useState(1)
  const [isAdding, setIsAdding] = useState(false)
  const [showNotification, setShowNotification] = useState(false)
  const { addToCart } = useCart()

  const handleAddToCart = async () => {
    if (stock === 0) return
    
    setIsAdding(true)
    try {
      await addToCart(productId, quantity)
      
      // Show success notification
      setShowNotification(true)
      setTimeout(() => setShowNotification(false), 3000)
      
    } catch (error) {
      console.error('Error adding to cart:', error)
      alert('Failed to add to cart. Please try again.')
    } finally {
      setIsAdding(false)
    }
  }

  return (
    <div className="space-y-4">
      {/* Quantity selector */}
      <div className="flex items-center space-x-4">
        <label htmlFor="quantity" className="text-sm font-medium text-gray-700">
          Quantity:
        </label>
        <select
          id="quantity"
          value={quantity}
          onChange={(e) => setQuantity(parseInt(e.target.value))}
          className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          disabled={isAdding || stock === 0}
        >
          {[...Array(Math.min(10, stock))].map((_, i) => (
            <option key={i + 1} value={i + 1}>
              {i + 1}
            </option>
          ))}
        </select>
        <span className="text-sm text-gray-500">
          (Max: {Math.min(10, stock)})
        </span>
      </div>
      
      {/* Add to cart button */}
      <button
        onClick={handleAddToCart}
        disabled={isAdding || stock === 0}
        className={`w-full px-6 py-3 rounded-lg font-semibold transition-all transform hover:scale-105 ${
          stock === 0
            ? 'bg-gray-300 cursor-not-allowed text-gray-500'
            : isAdding
            ? 'bg-blue-400 cursor-wait text-white'
            : 'bg-blue-500 hover:bg-blue-600 text-white shadow-md hover:shadow-lg'
        }`}
        data-testid="add-to-cart-button"
      >
        {stock === 0 
          ? 'Out of Stock' 
          : isAdding 
          ? 'Adding...' 
          : 'Add to Cart'}
      </button>
      
      {/* Success notification */}
      {showNotification && (
        <div className="fixed bottom-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg animate-bounce">
          ✓ Added to cart!
        </div>
      )}
    </div>
  )
}