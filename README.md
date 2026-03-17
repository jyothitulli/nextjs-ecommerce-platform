# Next.js 14 Headless CMS E-Commerce Platform

A production-grade e-commerce platform built with Next.js 14, Contentful CMS, Stripe payments, PostgreSQL, and Prisma ORM.

## Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Database**: PostgreSQL + Prisma ORM
- **CMS**: Contentful
- **Payments**: Stripe
- **Styling**: Tailwind CSS
- **Containerization**: Docker + Docker Compose

## Quick Start

### 1. Clone and setup environment
```bash
git clone <repo-url>
cd ecommerce-platform
cp .env.example .env
# Fill in your Stripe and Contentful keys in .env
```

### 2. Run with Docker
```bash
docker-compose up --build
```

The app will be available at **http://localhost:3000**

The database is automatically migrated and seeded on startup with 20 sample products and a test user.

## Environment Variables

See `.env.example` for all required variables.

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | PostgreSQL connection string |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe public key |
| `STRIPE_SECRET_KEY` | Stripe secret key |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook signing secret |
| `CMS_API_URL` | Contentful API URL |
| `CMS_API_KEY` | Contentful API key |
| `CMS_WEBHOOK_SECRET` | Secret for CMS revalidation webhook |

## API Routes

| Route | Method | Description |
|-------|--------|-------------|
| `/api/cart` | GET | Get cart contents |
| `/api/cart` | POST | Add item to cart |
| `/api/cart` | DELETE | Remove item from cart |
| `/api/checkout` | POST | Create Stripe checkout session |
| `/api/webhooks/stripe` | POST | Handle Stripe payment webhooks |
| `/api/revalidate` | POST | Trigger on-demand ISR revalidation |
| `/api/health` | GET | Health check endpoint |
| `/sitemap.xml` | GET | Dynamic XML sitemap |

## Testing Stripe Webhooks Locally

```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

## Test User Credentials
- **Email**: test.user@example.com
- **Password**: Password123!

## Architecture

- **ISR**: Product pages revalidate every 60 seconds and on-demand via `/api/revalidate`
- **Cache Tags**: Use `?tag=products` to revalidate all product pages at once
- **Security Headers**: CSP, HSTS, X-Frame-Options configured in `next.config.js`
- **JSON-LD**: Structured data on all product pages for SEO rich snippets
"# nextjs-ecommerce-platform" 
