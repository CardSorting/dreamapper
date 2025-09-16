import { NextResponse } from 'next/server'
import { db } from '@/db'
import { apps } from '@/db/schema'
import { eq, like, and, or, gte, lt, desc, asc } from 'drizzle-orm'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const q = searchParams.get('q')
  const category = searchParams.get('category')
  const price = searchParams.get('price')
  const rating = searchParams.get('rating')
  const sortBy = searchParams.get('sortBy') || 'popularity'

  if (!q) {
    return NextResponse.json({ error: 'Search query is required' }, { status: 400 })
  }

  try {
    let query = db.select().from(apps)
    const conditions = []

    // Search functionality
    const searchLower = `%${q.toLowerCase()}%`
    conditions.push(
      or(
        like(apps.name, searchLower),
        like(apps.developer, searchLower),
        like(apps.category, searchLower)
      )
    )

    // Apply filters
    if (category) {
      conditions.push(eq(apps.category, category))
    }

    if (price) {
      switch (price) {
        case 'free':
          conditions.push(eq(apps.isFree, true))
          break
        case 'paid':
          conditions.push(eq(apps.isFree, false))
          break
        case 'under5':
          conditions.push(and(eq(apps.isFree, false), lt(apps.price, 5)))
          break
        case 'under10':
          conditions.push(and(eq(apps.isFree, false), lt(apps.price, 10)))
          break
      }
    }

    if (rating) {
      const minRating = parseFloat(rating)
      conditions.push(gte(apps.rating, minRating))
    }

    // Apply all conditions
    if (conditions.length > 0) {
      query = query.where(and(...conditions)) as any
    }

    // Apply sorting
    switch (sortBy) {
      case 'rating':
        query = query.orderBy(desc(apps.averageRating), desc(apps.rating)) as any
        break
      case 'newest':
        query = query.orderBy(desc(apps.releaseDate), desc(apps.lastUpdated)) as any
        break
      case 'name':
        query = query.orderBy(asc(apps.name)) as any
        break
      case 'price-low':
        query = query.orderBy(asc(apps.price)) as any
        break
      case 'price-high':
        query = query.orderBy(desc(apps.price)) as any
        break
      case 'trending':
        query = query.orderBy(desc(apps.trendingScore)) as any
        break
      case 'downloads':
        query = query.orderBy(desc(apps.downloadCount)) as any
        break
      default: // popularity
        query = query.orderBy(desc(apps.popularityScore), desc(apps.downloadCount)) as any
    }

    const results = await query

    return NextResponse.json({
      results,
      total: results.length,
      query: q
    })
  } catch (error) {
    console.error('Error searching apps:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
