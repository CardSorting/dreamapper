import { NextResponse } from 'next/server'
import { db } from '@/db'
import { categories, apps } from '@/db/schema'
import { eq, inArray, and, or, like, gte, lt, desc, asc, count } from 'drizzle-orm'

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '12')
    const price = searchParams.get('price')
    const rating = searchParams.get('rating')
    const sortBy = searchParams.get('sortBy') || 'popularity'
    const subcategory = searchParams.get('subcategory')
    const search = searchParams.get('search')

    const category = await db.select().from(categories).where(eq(categories.id, id)).limit(1)
    
    if (!category.length) {
      return NextResponse.json({ error: 'Category not found' }, { status: 404 })
    }

    // Build conditions for filtering
    const conditions = [eq(apps.category, category[0]!.name)]

    // Price filter
    if (price) {
      switch (price) {
        case 'free':
          conditions.push(eq(apps.isFree, true))
          break
        case 'paid':
          conditions.push(eq(apps.isFree, false))
          break
        case 'under5':
          conditions.push(and(eq(apps.isFree, false), lt(apps.price, 5))!)
          break
        case 'under10':
          conditions.push(and(eq(apps.isFree, false), lt(apps.price, 10))!)
          break
        case 'under25':
          conditions.push(and(eq(apps.isFree, false), lt(apps.price, 25))!)
          break
      }
    }

    // Rating filter
    if (rating) {
      const minRating = parseFloat(rating.replace('+', ''))
      conditions.push(gte(apps.rating, minRating))
    }

    // Search functionality
    if (search) {
      const searchLower = `%${search.toLowerCase()}%`
      conditions.push(
        or(
          like(apps.name, searchLower),
          like(apps.developer, searchLower),
          like(apps.description, searchLower)
        )!
      )
    }

    // Subcategory filter (using tags for now)
    if (subcategory) {
      // This would need to be implemented based on your subcategory logic
      // For now, we'll skip this filter
    }

    // Build query with conditions
    let query = db.select().from(apps)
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

    // Get total count for pagination
    let countQuery = db.select({ count: count() }).from(apps)
    if (conditions.length > 0) {
      countQuery = countQuery.where(and(...conditions)) as any
    }
    const totalResult = await countQuery
    const total = totalResult[0]?.count || 0

    // Apply pagination
    const offset = (page - 1) * limit
    query = query.limit(limit).offset(offset) as any

    const categoryApps = await query
    const featuredApps = await db.select().from(apps).where(inArray(apps.id, category[0]!.featuredApps))

    const totalPages = Math.ceil(total / limit)

    return NextResponse.json({
      category: category[0]!,
      apps: categoryApps,
      featuredApps,
      pagination: {
        currentPage: page,
        totalPages,
        totalItems: total,
        itemsPerPage: limit,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1
      }
    })
  } catch (error) {
    console.error('Error fetching category:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
