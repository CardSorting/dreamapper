import { NextResponse } from 'next/server'
import { db } from '@/db'
import { apps, categories } from '@/db/schema'
import { eq, like, desc, asc } from 'drizzle-orm'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const type = searchParams.get('type')
  const category = searchParams.get('category')
  const search = searchParams.get('search')
  const limit = searchParams.get('limit')

  try {
    // Return specific data types
    switch (type) {
      case 'featured':
        const featuredApps = await db.select().from(apps)
          .where(eq(apps.isFeatured, true))
          .orderBy(desc(apps.popularityScore))
          .limit(6)
        return NextResponse.json(featuredApps)
      
      case 'top-charts':
        const topCharts = await db.select().from(apps)
          .orderBy(desc(apps.popularityScore))
          .limit(10)
        return NextResponse.json(topCharts)
      
      case 'new-releases':
        const newReleases = await db.select().from(apps)
          .where(eq(apps.isNewRelease, true))
          .orderBy(desc(apps.releaseDate))
          .limit(8)
        return NextResponse.json(newReleases)
      
      case 'categories':
        const allCategories = await db.select().from(categories)
        return NextResponse.json(allCategories)
      
      default:
        let query = db.select().from(apps)

        // Filter by category
        if (category) {
          query = query.where(eq(apps.category, category)) as any
        }

        // Search functionality
        if (search) {
          const searchLower = `%${search.toLowerCase()}%`
          query = query.where(
            like(apps.name, searchLower) ||
            like(apps.developer, searchLower) ||
            like(apps.category, searchLower)
          ) as any
        }

        // Apply limit if specified
        if (limit) {
          query = query.limit(parseInt(limit)) as any
        }

        const data = await query
        return NextResponse.json(data)
    }
  } catch (error) {
    console.error('Error fetching apps:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
