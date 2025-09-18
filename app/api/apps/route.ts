import { NextResponse } from 'next/server'
import { db } from '@/db'
import { aiModels, categories } from '@/db/schema'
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
        const featuredApps = await db.select().from(aiModels)
          .where(eq(aiModels.isFeatured, true))
          .orderBy(desc(aiModels.downloadCount))
          .limit(6)
        return NextResponse.json(featuredApps)
      
      case 'top-charts':
        const topCharts = await db.select().from(aiModels)
          .orderBy(desc(aiModels.downloadCount))
          .limit(10)
        return NextResponse.json(topCharts)
      
      case 'new-releases':
        const newReleases = await db.select().from(aiModels)
          .where(eq(aiModels.isNewRelease, true))
          .orderBy(desc(aiModels.releaseDate))
          .limit(8)
        return NextResponse.json(newReleases)
      
      case 'categories':
        const allCategories = await db.select().from(categories)
        return NextResponse.json(allCategories)
      
      default:
        let query = db.select().from(aiModels)

        // Filter by category
        if (category) {
          query = query.where(eq(aiModels.category, category)) as any
        }

        // Search functionality
        if (search) {
          const searchLower = `%${search.toLowerCase()}%`
          query = query.where(
            like(aiModels.name, searchLower) ||
            like(aiModels.creator, searchLower) ||
            like(aiModels.category, searchLower)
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
