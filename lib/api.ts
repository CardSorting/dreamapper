import { db } from '@/db'
import { apps, categories, reviews, App, Category, Review } from '@/db/schema'
import { eq, like, desc, and, or, ne, inArray, gte, lt, asc, count } from 'drizzle-orm'

// Use database directly when running on server-side (SSR/SSG)
const isServerSide = typeof window === 'undefined'

export async function getApps(params?: {
  type?: 'featured' | 'top-charts' | 'new-releases'
  category?: string
  search?: string
  limit?: number
}): Promise<App[]> {
  // Use database directly when running on server-side
  if (isServerSide) {
    try {
      // Return specific data types
      switch (params?.type) {
        case 'featured':
          return await db.select().from(apps)
            .where(eq(apps.isFeatured, true))
            .orderBy(desc(apps.popularityScore))
            .limit(6)
        case 'top-charts':
          return await db.select().from(apps)
            .orderBy(desc(apps.popularityScore))
            .limit(10)
        case 'new-releases':
          return await db.select().from(apps)
            .where(eq(apps.isNewRelease, true))
            .orderBy(desc(apps.releaseDate))
            .limit(8)
        default:
          const conditions = []

          // Filter by category
          if (params?.category) {
            conditions.push(eq(apps.category, params.category))
          }

          // Search functionality
          if (params?.search) {
            const searchLower = `%${params.search.toLowerCase()}%`
            conditions.push(
              or(
                like(apps.name, searchLower),
                like(apps.developer, searchLower),
                like(apps.category, searchLower)
              )
            )
          }

          // Build query
          let query = db.select().from(apps)
          if (conditions.length > 0) {
            query = query.where(and(...conditions)) as any
          }
          if (params?.limit) {
            query = query.limit(params.limit) as any
          }

          return await query
      }
    } catch (error) {
      console.error('Error fetching apps from database:', error)
      return []
    }
  }

  // During runtime, use API routes
  const API_BASE = process.env.NODE_ENV === 'production' 
    ? 'https://your-domain.com/api' 
    : 'http://localhost:3000/api'

  const searchParams = new URLSearchParams()
  
  if (params?.type) searchParams.set('type', params.type)
  if (params?.category) searchParams.set('category', params.category)
  if (params?.search) searchParams.set('search', params.search)
  if (params?.limit) searchParams.set('limit', params.limit.toString())

  const response = await fetch(`${API_BASE}/apps?${searchParams}`)
  if (!response.ok) {
    throw new Error('Failed to fetch apps')
  }
  return response.json()
}

export async function getApp(id: string): Promise<{
  app: App
  reviews: Review[]
  relatedApps: App[]
}> {
  // Use database directly when running on server-side
  if (isServerSide) {
    try {
      const appResult = await db.select().from(apps).where(eq(apps.id, id)).limit(1)
      if (!appResult.length) {
        throw new Error('App not found')
      }
      
      const app = appResult[0]
      if (!app) {
        throw new Error('App not found')
      }
      
      const appReviews = await db.select().from(reviews).where(eq(reviews.appId, id))
      const relatedApps = await db.select().from(apps)
        .where(and(
          eq(apps.category, app.category),
          ne(apps.id, id)
        ))
        .limit(4)
      
      return { app, reviews: appReviews, relatedApps }
    } catch (error) {
      console.error('Error fetching app from database:', error)
      throw error
    }
  }

  // During runtime, use API routes
  const API_BASE = process.env.NODE_ENV === 'production' 
    ? 'https://your-domain.com/api' 
    : 'http://localhost:3000/api'

  const response = await fetch(`${API_BASE}/apps/${id}`)
  if (!response.ok) {
    throw new Error('App not found')
  }
  return response.json()
}

export async function getCategories(): Promise<Category[]> {
  // Use database directly when running on server-side
  if (isServerSide) {
    try {
      return await db.select().from(categories)
    } catch (error) {
      console.error('Error fetching categories from database:', error)
      return []
    }
  }

  // During runtime, use API routes
  const API_BASE = process.env.NODE_ENV === 'production' 
    ? 'https://your-domain.com/api' 
    : 'http://localhost:3000/api'

  const response = await fetch(`${API_BASE}/categories`)
  if (!response.ok) {
    throw new Error('Failed to fetch categories')
  }
  return response.json()
}

export async function getCategory(id: string, params?: {
  page?: number
  limit?: number
  price?: string
  rating?: string
  sortBy?: string
  subcategory?: string
  search?: string
}): Promise<{
  category: Category
  apps: App[]
  featuredApps: App[]
  pagination: {
    currentPage: number
    totalPages: number
    totalItems: number
    itemsPerPage: number
    hasNextPage: boolean
    hasPrevPage: boolean
  }
}> {
  // Use database directly when running on server-side
  if (isServerSide) {
    try {
      const categoryResult = await db.select().from(categories).where(eq(categories.id, id)).limit(1)
      if (!categoryResult.length) {
        throw new Error('Category not found')
      }

      const category = categoryResult[0]
      if (!category) {
        throw new Error('Category not found')
      }
      
      // Build conditions for filtering
      const conditions = [eq(apps.category, category.name)]

      // Price filter
      if (params?.price) {
        switch (params.price) {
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
      if (params?.rating) {
        const minRating = parseFloat(params.rating.replace('+', ''))
        conditions.push(gte(apps.rating, minRating))
      }

      // Search functionality
      if (params?.search) {
        const searchLower = `%${params.search.toLowerCase()}%`
        conditions.push(
          or(
            like(apps.name, searchLower),
            like(apps.developer, searchLower),
            like(apps.description, searchLower)
          )!
        )
      }

      // Build query with conditions
      let query = db.select().from(apps)
      if (conditions.length > 0) {
        query = query.where(and(...conditions)) as any
      }

      // Apply sorting
      switch (params?.sortBy || 'popularity') {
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
      const page = params?.page || 1
      const limit = params?.limit || 12
      const offset = (page - 1) * limit
      query = query.limit(limit).offset(offset) as any

      const categoryApps = await query
      const featuredApps = await db.select().from(apps).where(inArray(apps.id, category.featuredApps))

      const totalPages = Math.ceil(total / limit)

      return { 
        category, 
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
      }
    } catch (error) {
      console.error('Error fetching category from database:', error)
      throw error
    }
  }

  // During runtime, use API routes
  const API_BASE = process.env.NODE_ENV === 'production' 
    ? 'https://your-domain.com/api' 
    : 'http://localhost:3000/api'

  const searchParams = new URLSearchParams()
  if (params?.page) searchParams.set('page', params.page.toString())
  if (params?.limit) searchParams.set('limit', params.limit.toString())
  if (params?.price) searchParams.set('price', params.price)
  if (params?.rating) searchParams.set('rating', params.rating)
  if (params?.sortBy) searchParams.set('sortBy', params.sortBy)
  if (params?.subcategory) searchParams.set('subcategory', params.subcategory)
  if (params?.search) searchParams.set('search', params.search)

  const response = await fetch(`${API_BASE}/categories/${id}?${searchParams}`)
  if (!response.ok) {
    throw new Error('Category not found')
  }
  return response.json()
}

export async function searchApps(params: {
  q: string
  category?: string
  price?: string
  rating?: string
  sortBy?: string
}): Promise<{
  results: App[]
  total: number
  query: string
}> {
  // Use database directly when running on server-side
  if (isServerSide) {
    try {
      const conditions = []

      // Search functionality
      const searchLower = `%${params.q.toLowerCase()}%`
      conditions.push(
        or(
          like(apps.name, searchLower),
          like(apps.developer, searchLower),
          like(apps.category, searchLower)
        )
      )

      // Apply filters
      if (params.category) {
        conditions.push(eq(apps.category, params.category))
      }

      if (params.price) {
        switch (params.price) {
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

      if (params.rating) {
        const minRating = parseFloat(params.rating)
        conditions.push(gte(apps.rating, minRating))
      }

      // Build query with conditions and sorting
      let query = db.select().from(apps)
      if (conditions.length > 0) {
        query = query.where(and(...conditions)) as any
      }

      // Apply sorting
      switch (params.sortBy) {
        case 'rating':
          query = query.orderBy(desc(apps.rating)) as any
          break
        case 'newest':
          query = query.orderBy(desc(apps.lastUpdated)) as any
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
        default: // popularity
          query = query.orderBy(desc(apps.reviewCount)) as any
      }

      const results = await query

      return {
        results,
        total: results.length,
        query: params.q
      }
    } catch (error) {
      console.error('Error searching apps from database:', error)
      return {
        results: [],
        total: 0,
        query: params.q
      }
    }
  }

  // During runtime, use API routes
  const API_BASE = process.env.NODE_ENV === 'production' 
    ? 'https://your-domain.com/api' 
    : 'http://localhost:3000/api'

  const searchParams = new URLSearchParams()
  searchParams.set('q', params.q)
  
  if (params.category) searchParams.set('category', params.category)
  if (params.price) searchParams.set('price', params.price)
  if (params.rating) searchParams.set('rating', params.rating)
  if (params.sortBy) searchParams.set('sortBy', params.sortBy)

  const response = await fetch(`${API_BASE}/search?${searchParams}`)
  if (!response.ok) {
    throw new Error('Search failed')
  }
  return response.json()
}

export async function getUserData(): Promise<{
  user: any
  downloads: any[]
  purchases: any[]
  notifications: any[]
}> {
  // Use mock data directly when running on server-side
  if (isServerSide) {
    const { currentUser, userDownloads, userPurchases, userNotifications } = await import('./userData')
    return {
      user: currentUser,
      downloads: userDownloads,
      purchases: userPurchases,
      notifications: userNotifications
    }
  }

  // During runtime, use API routes
  const API_BASE = process.env.NODE_ENV === 'production' 
    ? 'https://your-domain.com/api' 
    : 'http://localhost:3000/api'

  const response = await fetch(`${API_BASE}/user`)
  if (!response.ok) {
    throw new Error('Failed to fetch user data')
  }
  return response.json()
}
