// app/api/revalidate/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { revalidateTag } from 'next/cache'

export async function POST(request: NextRequest) {
  const secret = request.nextUrl.searchParams.get('secret')
  const tag = request.nextUrl.searchParams.get('tag')

  if (secret !== process.env.CMS_WEBHOOK_SECRET) {
    return new NextResponse(JSON.stringify({ message: 'Invalid secret' }), { status: 401 })
  }

  if (!tag) {
    return new NextResponse(JSON.stringify({ message: 'Missing tag param' }), { status: 400 })
  }

  revalidateTag(tag)

  return NextResponse.json({ revalidated: true, now: Date.now() })
}

export async function GET() {
  return NextResponse.json({
    message: 'Revalidation API endpoint',
    usage: 'POST /api/revalidate?secret=your-secret&tag=products'
  })
}
