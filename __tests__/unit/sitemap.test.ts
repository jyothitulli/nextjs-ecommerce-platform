/**
 * Unit Tests: Sitemap Generation Logic
 */

interface Product { slug: string; updatedAt: Date }

function generateSitemap(baseUrl: string, products: Product[]): string {
  const productUrls = products.map(p => `
    <url>
      <loc>${baseUrl}/products/${p.slug}</loc>
      <lastmod>${p.updatedAt.toISOString()}</lastmod>
    </url>`).join('')

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${baseUrl}</loc></url>
  <url><loc>${baseUrl}/products</loc></url>
  ${productUrls}
</urlset>`
}

describe('Sitemap: generateSitemap', () => {
  const BASE = 'http://localhost:3000'
  const products = [
    { slug: 'wireless-headphones', updatedAt: new Date('2025-01-01') },
    { slug: 'smart-watch', updatedAt: new Date('2025-01-02') },
  ]

  test('includes homepage URL', () => {
    const xml = generateSitemap(BASE, [])
    expect(xml).toContain(`<loc>${BASE}</loc>`)
  })

  test('includes products listing URL', () => {
    const xml = generateSitemap(BASE, [])
    expect(xml).toContain(`<loc>${BASE}/products</loc>`)
  })

  test('includes individual product URLs', () => {
    const xml = generateSitemap(BASE, products)
    expect(xml).toContain('/products/wireless-headphones')
    expect(xml).toContain('/products/smart-watch')
  })

  test('is valid XML with correct declaration', () => {
    const xml = generateSitemap(BASE, products)
    expect(xml).toMatch(/^<\?xml version="1\.0"/)
    expect(xml).toContain('<urlset')
    expect(xml).toContain('</urlset>')
  })

  test('works with no products', () => {
    const xml = generateSitemap(BASE, [])
    expect(xml).toContain('<urlset')
    expect(xml).not.toContain('/products/')
  })

  test('uses correct namespace', () => {
    const xml = generateSitemap(BASE, [])
    expect(xml).toContain('http://www.sitemaps.org/schemas/sitemap/0.9')
  })
})
