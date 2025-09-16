import { NextResponse } from 'next/server'
import { db } from '@/db'
import { apps, reviews } from '@/db/schema'
import { eq, and, ne } from 'drizzle-orm'

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const app = await db.select().from(apps).where(eq(apps.id, id)).limit(1)
    
    if (!app.length) {
      return NextResponse.json({ error: 'App not found' }, { status: 404 })
    }

    const appReviews = await db.select().from(reviews).where(eq(reviews.appId, id))
    const relatedApps = await db.select().from(apps)
      .where(and(
        eq(apps.category, app[0]!.category),
        ne(apps.id, id)
      ))
      .limit(4)

    return NextResponse.json({
      app: app[0]!,
      reviews: appReviews,
      relatedApps
    })
  } catch (error) {
    console.error('Error fetching app:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
