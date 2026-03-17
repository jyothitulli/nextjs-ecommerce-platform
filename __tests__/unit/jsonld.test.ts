/**
 * Unit Tests: JSON-LD Structured Data
 */

interface Product {
  name: string
  description: string
  price: number
  images: string[]
  stock: number
}

function buildJsonLd(product: Product) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: product.images,
    offers: {
      '@type': 'Offer',
      price: product.price,
      priceCurrency: 'USD',
      availability: product.stock > 0
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
    },
  }
}

describe('JSON-LD: buildJsonLd', () => {
  const product: Product = {
    name: 'Wireless Headphones',
    description: 'Great headphones',
    price: 99.99,
    images: ['https://example.com/img.jpg'],
    stock: 10,
  }

  test('sets correct @type as Product', () => {
    expect(buildJsonLd(product)['@type']).toBe('Product')
  })

  test('sets correct @context', () => {
    expect(buildJsonLd(product)['@context']).toBe('https://schema.org')
  })

  test('includes product name', () => {
    expect(buildJsonLd(product).name).toBe('Wireless Headphones')
  })

  test('includes product description', () => {
    expect(buildJsonLd(product).description).toBe('Great headphones')
  })

  test('includes images array', () => {
    expect(buildJsonLd(product).image).toEqual(['https://example.com/img.jpg'])
  })

  test('includes offers with price', () => {
    const ld = buildJsonLd(product)
    expect(ld.offers.price).toBe(99.99)
    expect(ld.offers.priceCurrency).toBe('USD')
  })

  test('sets InStock when stock > 0', () => {
    const ld = buildJsonLd({ ...product, stock: 5 })
    expect(ld.offers.availability).toBe('https://schema.org/InStock')
  })

  test('sets OutOfStock when stock is 0', () => {
    const ld = buildJsonLd({ ...product, stock: 0 })
    expect(ld.offers.availability).toBe('https://schema.org/OutOfStock')
  })

  test('is serializable to JSON without errors', () => {
    expect(() => JSON.stringify(buildJsonLd(product))).not.toThrow()
  })
})
