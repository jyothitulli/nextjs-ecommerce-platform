// components/CartIndicator.tsx
'use client'

import { useCart } from '@/context/CartContext'
import Link from 'next/link'
import { useEffect, useState } from 'react'

export default function CartIndicator() {
  const { itemCount, isLoading } = useCart()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <Link href="/cart" className="relative inline-flex items-center group">
      <span className="text-gray-700 group-hover:text-gray-900 transition-colors">🛒 Cart</span>
      <span
        data-testid="cart-item-count"
        className={`ml-2 text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold ${
          mounted && !isLoading && itemCount > 0
            ? 'bg-blue-500 text-white'
            : 'bg-gray-200 text-gray-600'
        }`}
      >
        {mounted && !isLoading ? itemCount : 0}
      </span>
    </Link>
  )
}
