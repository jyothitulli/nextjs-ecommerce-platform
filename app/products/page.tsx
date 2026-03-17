// app/products/page.tsx
import { prisma } from '@/lib/prisma'
import Image from 'next/image'
import Link from 'next/link'

// ISR: Revalidate every 60 seconds
export const revalidate = 60

async function getProducts() {
  try {
    const products = await prisma.product.findMany()
    return products
  } catch (error) {
    console.error('Database connection error:', error)
    return []
  }
}

export default async function ProductsPage() {
  const products = await getProducts()

  return (
    <div className="min-h-screen p-8">
      <h1 className="text-3xl font-bold mb-8">Our Products</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => {
          const firstImage = product.images?.[0] || null
          return (
            <div 
              key={product.id}
              className="border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow"
              data-testid={`product-card-${product.id}`}
            >
              <Link href={`/products/${product.slug}`}>
                <div className="relative w-full h-48 mb-4">
                  {firstImage ? (
                    <Image
                      src={firstImage}
                      alt={product.name}
                      fill
                      className="object-cover rounded-lg"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  ) : (
                    <div className="w-full h-48 bg-gray-200 rounded-lg flex items-center justify-center">
                      <span className="text-gray-400">No image</span>
                    </div>
                  )}
                </div>
                
                <h2 className="text-xl font-semibold mb-2">{product.name}</h2>
                <p className="text-gray-600 mb-2 line-clamp-2">{product.description}</p>
                <p className="text-lg font-bold text-blue-600">
                  ${product.price.toFixed(2)}
                </p>
                <p className="text-sm text-gray-500 mt-2">Stock: {product.stock}</p>
              </Link>
            </div>
          )
        })}
      </div>
    </div>
  )
}