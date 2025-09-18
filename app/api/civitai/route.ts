import { NextResponse } from 'next/server'
import { civitaiService, convertCivitAIModelToApp } from '@/lib/civitai'
import { db } from '@/db'
import { aiModels } from '@/db/schema'
import { eq, desc, like, or, and } from 'drizzle-orm'

// Disable caching for this dynamic API route
export const dynamic = 'force-dynamic'
export const revalidate = 0

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const action = searchParams.get('action') || 'models'
  
  try {
    switch (action) {
      case 'models': {
        const limit = searchParams.get('limit') ? parseInt(searchParams.get('limit')!) : 20
        const page = searchParams.get('page') ? parseInt(searchParams.get('page')!) : 1
        const query = searchParams.get('query') || undefined
        const tag = searchParams.get('tag') || undefined
        const type = searchParams.get('type') || undefined
        const sort = searchParams.get('sort') as any || 'Most Downloaded'
        const nsfw = searchParams.get('nsfw') === 'true'
        const forceRefresh = searchParams.get('refresh') === 'true'

        try {
          let dbModels: any[] = []
          let totalCount = 0
          
          // First, try to get models from database if not forcing refresh
          if (!forceRefresh) {
            const conditions = []
            
            // Filter by NSFW
            if (!nsfw) {
              conditions.push(eq(aiModels.nsfw, false))
            }
            
            // Filter by model type
            if (type && type !== 'all') {
              conditions.push(eq(aiModels.modelType, type))
            }
            
            // Search functionality
            if (query) {
              const searchLower = `%${query.toLowerCase()}%`
              conditions.push(
                or(
                  like(aiModels.name, searchLower),
                  like(aiModels.creator, searchLower),
                  like(aiModels.description, searchLower)
                )
              )
            }

            // Build query
            let dbQuery = db.select().from(aiModels)
            if (conditions.length > 0) {
              dbQuery = dbQuery.where(and(...conditions)) as any
            }

            // Apply sorting
            switch (sort) {
              case 'Most Downloaded':
                dbQuery = dbQuery.orderBy(desc(aiModels.downloadCount)) as any
                break
              case 'Highest Rated':
                dbQuery = dbQuery.orderBy(desc(aiModels.rating)) as any
                break
              case 'Newest':
                dbQuery = dbQuery.orderBy(desc(aiModels.releaseDate)) as any
                break
              default:
                dbQuery = dbQuery.orderBy(desc(aiModels.downloadCount)) as any
            }

            // Apply pagination
            const offset = (page - 1) * limit
            dbQuery = dbQuery.limit(limit).offset(offset) as any

            dbModels = await dbQuery
            
            // Get total count for pagination
            let countQuery = db.select().from(aiModels)
            if (conditions.length > 0) {
              countQuery = countQuery.where(and(...conditions)) as any
            }
            const countResult = await countQuery
            totalCount = countResult.length
          }

          // If we have models in the database and not forcing refresh, return them
          if (dbModels.length > 0 && !forceRefresh) {
            const response = {
              items: dbModels,
              metadata: {
                totalItems: totalCount.toString(),
                currentPage: page.toString(),
                pageSize: limit.toString(),
                totalPages: Math.ceil(totalCount / limit).toString(),
                nextPage: page < Math.ceil(totalCount / limit) ? (page + 1).toString() : undefined,
                prevPage: page > 1 ? (page - 1).toString() : undefined
              }
            }
            
            const jsonResponse = NextResponse.json(response)
            jsonResponse.headers.set('Cache-Control', 'no-cache, no-store, must-revalidate')
            jsonResponse.headers.set('Pragma', 'no-cache')
            jsonResponse.headers.set('Expires', '0')
            jsonResponse.headers.set('X-Data-Source', 'database')
            
            return jsonResponse
          }

          // If no models in database or forcing refresh, fetch from CivitAI
          const params: any = {
            limit,
            page,
            query,
            tag,
            sort,
            nsfw: nsfw,
            supportsGeneration: true
          }

          if (type && type !== 'all') {
            params.types = [type]
          }

          const civitaiResponse = await civitaiService.getModels(params)
          
          // Convert and store models in database
          if (civitaiResponse.items && civitaiResponse.items.length > 0) {
            const convertedModels = civitaiResponse.items.map((model: any) => convertCivitAIModelToApp(model))
            
            // Store in database (upsert based on civitaiId)
            for (const model of convertedModels) {
              try {
                // Check if model already exists
                const existingModel = await db.select().from(aiModels)
                  .where(eq(aiModels.civitaiId, model.civitaiId))
                  .limit(1)
                
                if (existingModel.length > 0) {
                  // Update existing model
                  await db.update(aiModels)
                    .set({
                      ...model,
                      updatedAt: new Date()
                    })
                    .where(eq(aiModels.civitaiId, model.civitaiId))
                } else {
                  // Insert new model
                  await db.insert(aiModels).values(model)
                }
              } catch (error) {
                console.error('Error storing model in database:', error)
                // Continue with other models even if one fails
              }
            }
          }
          
          const jsonResponse = NextResponse.json(civitaiResponse)
          jsonResponse.headers.set('Cache-Control', 'no-cache, no-store, must-revalidate')
          jsonResponse.headers.set('Pragma', 'no-cache')
          jsonResponse.headers.set('Expires', '0')
          jsonResponse.headers.set('X-Data-Source', 'civitai')
          
          return jsonResponse

        } catch (error) {
          console.error('Error in models endpoint:', error)
          // Fallback to CivitAI if database fails
          const params: any = {
            limit,
            page,
            query,
            tag,
            sort,
            nsfw: nsfw,
            supportsGeneration: true
          }

          if (type && type !== 'all') {
            params.types = [type]
          }

          const response = await civitaiService.getModels(params)
          const jsonResponse = NextResponse.json(response)
          jsonResponse.headers.set('Cache-Control', 'no-cache, no-store, must-revalidate')
          jsonResponse.headers.set('Pragma', 'no-cache')
          jsonResponse.headers.set('Expires', '0')
          jsonResponse.headers.set('X-Data-Source', 'civitai-fallback')
          
          return jsonResponse
        }
      }

      case 'model': {
        const modelId = searchParams.get('id')
        if (!modelId) {
          return NextResponse.json({ error: 'Model ID is required' }, { status: 400 })
        }

        const model = await civitaiService.getModel(parseInt(modelId))
        const jsonResponse = NextResponse.json(model)
        
        // Add cache control headers to prevent unwanted caching
        jsonResponse.headers.set('Cache-Control', 'no-cache, no-store, must-revalidate')
        jsonResponse.headers.set('Pragma', 'no-cache')
        jsonResponse.headers.set('Expires', '0')
        
        return jsonResponse
      }

      case 'tags': {
        const limit = searchParams.get('limit') ? parseInt(searchParams.get('limit')!) : 50
        const page = searchParams.get('page') ? parseInt(searchParams.get('page')!) : 1
        const query = searchParams.get('query')

        const response = await civitaiService.getTags({ 
          limit, 
          page, 
          ...(query && { query }) 
        })
        const jsonResponse = NextResponse.json(response)
        
        // Add cache control headers to prevent unwanted caching
        jsonResponse.headers.set('Cache-Control', 'no-cache, no-store, must-revalidate')
        jsonResponse.headers.set('Pragma', 'no-cache')
        jsonResponse.headers.set('Expires', '0')
        
        return jsonResponse
      }

      case 'popular': {
        const limit = searchParams.get('limit') ? parseInt(searchParams.get('limit')!) : 20
        const response = await civitaiService.getPopularModels(limit)
        const jsonResponse = NextResponse.json(response)
        
        // Add cache control headers to prevent unwanted caching
        jsonResponse.headers.set('Cache-Control', 'no-cache, no-store, must-revalidate')
        jsonResponse.headers.set('Pragma', 'no-cache')
        jsonResponse.headers.set('Expires', '0')
        
        return jsonResponse
      }

      case 'by-type': {
        const type = searchParams.get('type')
        if (!type) {
          return NextResponse.json({ error: 'Type is required' }, { status: 400 })
        }

        const limit = searchParams.get('limit') ? parseInt(searchParams.get('limit')!) : 20
        const response = await civitaiService.getModelsByType(type, limit)
        const jsonResponse = NextResponse.json(response)
        
        // Add cache control headers to prevent unwanted caching
        jsonResponse.headers.set('Cache-Control', 'no-cache, no-store, must-revalidate')
        jsonResponse.headers.set('Pragma', 'no-cache')
        jsonResponse.headers.set('Expires', '0')
        
        return jsonResponse
      }

      default:
        return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
    }
  } catch (error) {
    console.error('CivitAI API error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch data from CivitAI' },
      { status: 500 }
    )
  }
}
