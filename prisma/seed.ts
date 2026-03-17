import { PrismaClient } from '@prisma/client'
import * as crypto from 'crypto'

const prisma = new PrismaClient()

function hashPassword(password: string): string {
  return crypto.createHash('sha256').update(password).digest('hex')
}

async function main() {
  console.log('🌱 Starting seeding...')

  // Create test user
  await prisma.user.upsert({
    where: { email: 'test.user@example.com' },
    update: {},
    create: {
      email: 'test.user@example.com',
      password: hashPassword('Password123!'),
      name: 'Test User',
    },
  })
  console.log('✅ Test user created')

  const products = [
    { cmsId: 'prod_1', name: 'Wireless Headphones', description: 'Premium noise-cancelling wireless headphones with 30hr battery life', price: 99.99, images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800'], stock: 50, slug: 'wireless-headphones' },
    { cmsId: 'prod_2', name: 'Smart Watch', description: 'Advanced fitness tracker with heart rate monitor and GPS', price: 199.99, images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800'], stock: 30, slug: 'smart-watch' },
    { cmsId: 'prod_3', name: 'Laptop Backpack', description: 'Water-resistant laptop backpack with USB charging port and organizer', price: 49.99, images: ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800'], stock: 100, slug: 'laptop-backpack' },
    { cmsId: 'prod_4', name: 'Mechanical Keyboard', description: 'RGB mechanical keyboard with Cherry MX switches', price: 129.99, images: ['https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800'], stock: 45, slug: 'mechanical-keyboard' },
    { cmsId: 'prod_5', name: 'USB-C Hub', description: '7-in-1 USB-C hub with HDMI, USB 3.0, and PD charging', price: 39.99, images: ['https://images.unsplash.com/photo-1625948515291-7b30e2e6a2e4?w=800'], stock: 80, slug: 'usb-c-hub' },
    { cmsId: 'prod_6', name: 'Webcam HD', description: '1080p HD webcam with built-in microphone for video calls', price: 79.99, images: ['https://images.unsplash.com/photo-1587826080692-f439cd0b70da?w=800'], stock: 60, slug: 'webcam-hd' },
    { cmsId: 'prod_7', name: 'Monitor Stand', description: 'Adjustable monitor stand with drawer and cable management', price: 34.99, images: ['https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=800'], stock: 70, slug: 'monitor-stand' },
    { cmsId: 'prod_8', name: 'Wireless Mouse', description: 'Ergonomic wireless mouse with silent clicks and long battery life', price: 29.99, images: ['https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800'], stock: 120, slug: 'wireless-mouse' },
    { cmsId: 'prod_9', name: 'Desk Lamp LED', description: 'Smart LED desk lamp with adjustable brightness and color temperature', price: 44.99, images: ['https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800'], stock: 55, slug: 'desk-lamp-led' },
    { cmsId: 'prod_10', name: 'Phone Stand', description: 'Adjustable aluminum phone and tablet stand for desk', price: 19.99, images: ['https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=800'], stock: 200, slug: 'phone-stand' },
    { cmsId: 'prod_11', name: 'Noise Machine', description: 'White noise machine for better sleep and focus', price: 54.99, images: ['https://images.unsplash.com/photo-1545454675-3531b543be5d?w=800'], stock: 40, slug: 'noise-machine' },
    { cmsId: 'prod_12', name: 'Cable Organizer', description: 'Silicone cable clips and organizers for desk management', price: 14.99, images: ['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800'], stock: 300, slug: 'cable-organizer' },
    { cmsId: 'prod_13', name: 'Laptop Cooling Pad', description: 'Laptop cooling pad with 5 fans and adjustable height', price: 32.99, images: ['https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800'], stock: 65, slug: 'laptop-cooling-pad' },
    { cmsId: 'prod_14', name: 'Portable Charger', description: '20000mAh power bank with fast charging and dual USB', price: 45.99, images: ['https://images.unsplash.com/photo-1609592756940-73bf9f5f9b6c?w=800'], stock: 90, slug: 'portable-charger' },
    { cmsId: 'prod_15', name: 'Screen Cleaner Kit', description: 'Complete screen cleaning kit for monitors, laptops, and phones', price: 12.99, images: ['https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800'], stock: 500, slug: 'screen-cleaner-kit' },
    { cmsId: 'prod_16', name: 'Bluetooth Speaker', description: 'Portable waterproof Bluetooth speaker with 360° sound', price: 69.99, images: ['https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800'], stock: 75, slug: 'bluetooth-speaker' },
    { cmsId: 'prod_17', name: 'Smart Plug', description: 'WiFi smart plug with energy monitoring and voice control', price: 24.99, images: ['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800'], stock: 150, slug: 'smart-plug' },
    { cmsId: 'prod_18', name: 'Ergonomic Chair Cushion', description: 'Memory foam seat cushion for office chair with coccyx cutout', price: 37.99, images: ['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800'], stock: 85, slug: 'ergonomic-chair-cushion' },
    { cmsId: 'prod_19', name: 'Document Scanner', description: 'Portable document scanner with auto-crop and cloud sync', price: 119.99, images: ['https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=800'], stock: 25, slug: 'document-scanner' },
    { cmsId: 'prod_20', name: 'Wireless Charger', description: 'Fast wireless charging pad compatible with all Qi devices', price: 22.99, images: ['https://images.unsplash.com/photo-1591815302525-756a9bcc3425?w=800'], stock: 110, slug: 'wireless-charger' },
  ]

  for (const product of products) {
    await prisma.product.upsert({
      where: { cmsId: product.cmsId },
      update: product,
      create: product,
    })
    console.log(`✅ Product: ${product.name}`)
  }

  console.log('✨ Seeding finished!')
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
