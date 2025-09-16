import { NextResponse } from 'next/server'
import { db } from '@/db'
import { apps } from '@/db/schema'
import { eq, desc, and, gte } from 'drizzle-orm'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const type = searchParams.get('type') || 'popular'
  const limit = parseInt(searchParams.get('limit') || '10')

  try {
    let query = db.select().from(apps)

    switch (type) {
      case 'popular':
        // Most popular based on popularity score and download count
        query = query.orderBy(desc(apps.popularityScore), desc(apps.downloadCount)) as any
        break
      
      case 'rated':
        // Highest rated apps
        query = query.orderBy(desc(apps.averageRating), desc(apps.ratingCount)) as any
        break
      
      case 'featured':
        // Featured apps
        query = query
          .where(eq(apps.isFeatured, true))
          .orderBy(desc(apps.popularityScore)) as any
        break
      
      case 'trending':
        // Trending apps
        query = query
          .where(eq(apps.isTrending, true))
          .orderBy(desc(apps.trendingScore)) as any
        break
      
      case 'new':
        // New releases
        query = query
          .where(eq(apps.isNewRelease, true))
          .orderBy(desc(apps.releaseDate)) as any
        break
      
      case 'free':
        // Best free apps
        query = query
          .where(eq(apps.isFree, true))
          .orderBy(desc(apps.popularityScore)) as any
        break
      
      case 'editor-choice':
        // Editor's choice apps
        query = query
          .where(eq(apps.isEditorChoice, true))
          .orderBy(desc(apps.popularityScore)) as any
        break
      
      case 'weekly-downloads':
        // Apps with most weekly downloads
        query = query.orderBy(desc(apps.weeklyDownloads)) as any
        break
      
      case 'monthly-downloads':
        // Apps with most monthly downloads
        query = query.orderBy(desc(apps.monthlyDownloads)) as any
        break
      
      default:
        query = query.orderBy(desc(apps.popularityScore)) as any
    }

    const results = await query.limit(limit)
    
    return NextResponse.json({
      type,
      results,
      total: results.length
    })
  } catch (error) {
    console.error('Error fetching rankings:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
