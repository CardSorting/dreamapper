import { NextResponse } from 'next/server'
import { civitaiService } from '@/lib/civitai'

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

        const params: any = {
          limit,
          page,
          query,
          tag,
          sort,
          nsfw: nsfw,
          supportsGeneration: true
        }

        if (type) {
          params.types = [type]
        }

        const response = await civitaiService.getModels(params)
        const jsonResponse = NextResponse.json(response)
        
        // Add cache control headers to prevent unwanted caching
        jsonResponse.headers.set('Cache-Control', 'no-cache, no-store, must-revalidate')
        jsonResponse.headers.set('Pragma', 'no-cache')
        jsonResponse.headers.set('Expires', '0')
        
        return jsonResponse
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
