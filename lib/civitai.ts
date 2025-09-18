// CivitAI API service for fetching AI models
export interface CivitAIModel {
  id: number
  name: string
  description: string
  type: 'Checkpoint' | 'TextualInversion' | 'Hypernetwork' | 'AestheticGradient' | 'LORA' | 'Controlnet' | 'Poses'
  nsfw: boolean
  tags: string[]
  mode: 'Archived' | 'TakenDown' | null
  creator: {
    username: string
    image: string | null
  }
  stats: {
    downloadCount: number
    favoriteCount: number
    commentCount: number
    ratingCount: number
    rating: number
  }
  modelVersions: ModelVersion[]
}

export interface ModelVersion {
  id: number
  name: string
  description: string
  createdAt: string
  downloadUrl: string
  trainedWords: string[]
  files: ModelFile[]
  images: ModelImage[]
  stats: {
    downloadCount: number
    ratingCount: number
    rating: number
  }
}

export interface ModelFile {
  sizeKb: number
  pickleScanResult: string
  virusScanResult: string
  scannedAt: string | null
  primary?: boolean
  metadata: {
    fp?: 'fp16' | 'fp32'
    size?: 'full' | 'pruned'
    format?: 'SafeTensor' | 'PickleTensor' | 'Other'
  }
}

export interface ModelImage {
  id: string
  url: string
  nsfw: string
  width: number
  height: number
  hash: string
  meta: any | null
}

export interface CivitAIResponse {
  items: CivitAIModel[]
  metadata: {
    totalItems: string
    currentPage: string
    pageSize: string
    totalPages: string
    nextPage?: string
    prevPage?: string
  }
}

export interface CivitAITag {
  name: string
  modelCount: number
  link: string
}

export interface CivitAITagsResponse {
  items: CivitAITag[]
  metadata: {
    totalItems: string
    currentPage: string
    pageSize: string
    totalPages: string
    nextPage?: string
    prevPage?: string
  }
}

const CIVITAI_BASE_URL = 'https://civitai.com/api/v1'

export class CivitAIService {
  private static instance: CivitAIService
  private apiKey: string | undefined

  constructor(apiKey?: string) {
    this.apiKey = apiKey
  }

  public static getInstance(apiKey?: string): CivitAIService {
    if (!CivitAIService.instance) {
      CivitAIService.instance = new CivitAIService(apiKey)
    }
    return CivitAIService.instance
  }

  private async fetchWithRetry(url: string, retries = 3): Promise<Response> {
    for (let i = 0; i < retries; i++) {
      try {
        const headers: Record<string, string> = {
          'Content-Type': 'application/json',
        }

        if (this.apiKey) {
          headers['Authorization'] = `Bearer ${this.apiKey}`
        }

        const response = await fetch(url, { headers })
        
        if (response.status === 429) {
          // Rate limited, wait and retry
          const waitTime = Math.pow(2, i) * 1000 // Exponential backoff
          console.log(`Rate limited, waiting ${waitTime}ms before retry ${i + 1}/${retries}`)
          await new Promise(resolve => setTimeout(resolve, waitTime))
          continue
        }

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }

        return response
      } catch (error) {
        if (i === retries - 1) throw error
        console.log(`Request failed, retrying... (${i + 1}/${retries})`)
        await new Promise(resolve => setTimeout(resolve, 1000))
      }
    }
    throw new Error('Max retries exceeded')
  }

  async getModels(params?: {
    limit?: number
    page?: number
    query?: string
    tag?: string
    username?: string
    types?: string[]
    sort?: 'Highest Rated' | 'Most Downloaded' | 'Newest'
    period?: 'AllTime' | 'Year' | 'Month' | 'Week' | 'Day'
    rating?: number
    favorites?: boolean
    hidden?: boolean
    primaryFileOnly?: boolean
    allowNoCredit?: boolean
    allowDerivatives?: boolean
    allowDifferentLicenses?: boolean
    allowCommercialUse?: 'None' | 'Image' | 'Rent' | 'Sell'
    nsfw?: boolean
    supportsGeneration?: boolean
  }): Promise<CivitAIResponse> {
    const searchParams = new URLSearchParams()
    
    if (params?.limit) searchParams.set('limit', params.limit.toString())
    if (params?.page) searchParams.set('page', params.page.toString())
    if (params?.query) searchParams.set('query', params.query)
    if (params?.tag) searchParams.set('tag', params.tag)
    if (params?.username) searchParams.set('username', params.username)
    if (params?.types) params.types.forEach(type => searchParams.append('types', type))
    if (params?.sort) searchParams.set('sort', params.sort)
    if (params?.period) searchParams.set('period', params.period)
    if (params?.rating) searchParams.set('rating', params.rating.toString())
    if (params?.favorites !== undefined) searchParams.set('favorites', params.favorites.toString())
    if (params?.hidden !== undefined) searchParams.set('hidden', params.hidden.toString())
    if (params?.primaryFileOnly !== undefined) searchParams.set('primaryFileOnly', params.primaryFileOnly.toString())
    if (params?.allowNoCredit !== undefined) searchParams.set('allowNoCredit', params.allowNoCredit.toString())
    if (params?.allowDerivatives !== undefined) searchParams.set('allowDerivatives', params.allowDerivatives.toString())
    if (params?.allowDifferentLicenses !== undefined) searchParams.set('allowDifferentLicenses', params.allowDifferentLicenses.toString())
    if (params?.allowCommercialUse) searchParams.set('allowCommercialUse', params.allowCommercialUse)
    if (params?.nsfw !== undefined) searchParams.set('nsfw', params.nsfw.toString())
    if (params?.supportsGeneration !== undefined) searchParams.set('supportsGeneration', params.supportsGeneration.toString())

    const url = `${CIVITAI_BASE_URL}/models?${searchParams.toString()}`
    const response = await this.fetchWithRetry(url)
    return response.json()
  }

  async getModel(modelId: number): Promise<CivitAIModel> {
    const url = `${CIVITAI_BASE_URL}/models/${modelId}`
    const response = await this.fetchWithRetry(url)
    return response.json()
  }

  async getModelVersion(modelVersionId: number): Promise<ModelVersion> {
    const url = `${CIVITAI_BASE_URL}/model-versions/${modelVersionId}`
    const response = await this.fetchWithRetry(url)
    return response.json()
  }

  async getModelVersionByHash(hash: string): Promise<ModelVersion> {
    const url = `${CIVITAI_BASE_URL}/model-versions/by-hash/${hash}`
    const response = await this.fetchWithRetry(url)
    return response.json()
  }

  async getTags(params?: {
    limit?: number
    page?: number
    query?: string
  }): Promise<CivitAITagsResponse> {
    const searchParams = new URLSearchParams()
    
    if (params?.limit) searchParams.set('limit', params.limit.toString())
    if (params?.page) searchParams.set('page', params.page.toString())
    if (params?.query) searchParams.set('query', params.query)

    const url = `${CIVITAI_BASE_URL}/tags?${searchParams.toString()}`
    const response = await this.fetchWithRetry(url)
    return response.json()
  }

  // Helper method to get safe models (non-NSFW)
  async getSafeModels(params?: {
    limit?: number
    page?: number
    query?: string
    tag?: string
    types?: string[]
    sort?: 'Highest Rated' | 'Most Downloaded' | 'Newest'
    period?: 'AllTime' | 'Year' | 'Month' | 'Week' | 'Day'
  }): Promise<CivitAIResponse> {
    return this.getModels({
      ...params,
      nsfw: false,
      supportsGeneration: true
    })
  }

  // Helper method to get popular models
  async getPopularModels(limit = 50): Promise<CivitAIResponse> {
    return this.getModels({
      limit,
      sort: 'Most Downloaded',
      period: 'Month',
      nsfw: false,
      supportsGeneration: true
    })
  }

  // Helper method to get models by type
  async getModelsByType(type: string, limit = 20): Promise<CivitAIResponse> {
    return this.getModels({
      limit,
      types: [type],
      nsfw: false,
      sort: 'Highest Rated'
    })
  }
}

// Export a default instance
export const civitaiService = CivitAIService.getInstance()

// Helper function to convert CivitAI model to app format
export function convertCivitAIModelToApp(model: CivitAIModel): any {
  const latestVersion = model.modelVersions[0]
  const primaryImage = latestVersion?.images?.find(img => !img.nsfw) || latestVersion?.images?.[0]
  const screenshots = latestVersion?.images?.filter(img => !img.nsfw).map(img => img.url) || []
  
  // Calculate size from primary file
  const primaryFile = latestVersion?.files?.find(file => file.primary) || latestVersion?.files?.[0]
  const sizeInMB = primaryFile ? Math.round(primaryFile.sizeKb / 1024) : 0
  const size = sizeInMB > 1024 ? `${(sizeInMB / 1024).toFixed(1)}GB` : `${sizeInMB}MB`

  // Map model type to category
  const categoryMap: Record<string, string> = {
    'Checkpoint': 'AI Models',
    'LORA': 'Style Transfer',
    'TextualInversion': 'Text Effects',
    'Controlnet': 'Image Control',
    'Hypernetwork': 'AI Models',
    'AestheticGradient': 'Style Transfer',
    'Poses': 'Animation'
  }

  // Create AI-specific metadata to store in description fields
  const aiMetadata = {
    modelType: model.type,
    trainedWords: latestVersion?.trainedWords || [],
    baseModel: primaryFile?.metadata?.format === 'SafeTensor' ? 'Stable Diffusion' : 'Unknown',
    civitaiId: model.id,
    civitaiVersionId: latestVersion?.id,
    downloadUrl: latestVersion?.downloadUrl,
    originalDescription: model.description
  }

  // Store AI metadata in longDescription as JSON, with original description
  const longDescription = `${model.description}\n\n<!-- AI_METADATA:${JSON.stringify(aiMetadata)} -->`

  return {
    id: model.id.toString(),
    name: model.name,
    developer: model.creator.username,
    category: categoryMap[model.type] || 'AI Models',
    rating: model.stats.rating || 0,
    reviewCount: model.stats.ratingCount || 0,
    price: 0, // CivitAI models are free
    isFree: true,
    icon: primaryImage?.url || '/placeholder-icon.png',
    screenshots: screenshots.length > 0 ? screenshots : [primaryImage?.url || '/placeholder-screenshot.png'],
    description: `${model.type} • ${model.description.replace(/<[^>]*>/g, '').substring(0, 150)}...`, // Include model type in description
    longDescription,
    version: latestVersion?.name || '1.0',
    size,
    ageRating: model.nsfw ? '18+' : 'Everyone',
    lastUpdated: latestVersion?.createdAt ? new Date(latestVersion.createdAt).toLocaleDateString() : new Date().toLocaleDateString(),
    features: [model.type, ...(latestVersion?.trainedWords || []).slice(0, 4)], // Include model type and trigger words as features
    tags: [...model.tags, model.type], // Include model type in tags
    
    downloadCount: model.stats.downloadCount || 0,
    weeklyDownloads: Math.round((model.stats.downloadCount || 0) * 0.1), // Estimate
    monthlyDownloads: Math.round((model.stats.downloadCount || 0) * 0.3), // Estimate
    trendingScore: model.stats.favoriteCount || 0,
    popularityScore: (model.stats.downloadCount || 0) * 0.7 + (model.stats.favoriteCount || 0) * 0.3,
    isFeatured: (model.stats.downloadCount || 0) > 10000,
    isEditorChoice: model.stats.rating > 4.5,
    isTrending: (model.stats.favoriteCount || 0) > 1000,
    isNewRelease: latestVersion?.createdAt ? (new Date().getTime() - new Date(latestVersion.createdAt).getTime()) < 30 * 24 * 60 * 60 * 1000 : false, // 30 days
    releaseDate: latestVersion?.createdAt ? new Date(latestVersion.createdAt) : new Date(),
    lastFeaturedDate: null,
    trendingStartDate: null,
    averageRating: model.stats.rating || 0,
    ratingCount: model.stats.ratingCount || 0,
    fiveStarCount: Math.round((model.stats.ratingCount || 0) * 0.6),
    fourStarCount: Math.round((model.stats.ratingCount || 0) * 0.25),
    threeStarCount: Math.round((model.stats.ratingCount || 0) * 0.1),
    twoStarCount: Math.round((model.stats.ratingCount || 0) * 0.04),
    oneStarCount: Math.round((model.stats.ratingCount || 0) * 0.01),
    createdAt: new Date(),
    updatedAt: new Date()
  }
}

// Helper function to extract AI metadata from app data
export function extractAIMetadata(app: any): {
  modelType?: string
  trainedWords?: string[]
  baseModel?: string
  civitaiId?: number
  civitaiVersionId?: number
  downloadUrl?: string
  originalDescription?: string
} {
  try {
    const match = app.longDescription?.match(/<!-- AI_METADATA:(.+?) -->/)
    if (match) {
      return JSON.parse(match[1])
    }
  } catch (error) {
    console.error('Error parsing AI metadata:', error)
  }
  
  // Fallback: try to extract from other fields
  const modelType = app.tags?.find((tag: string) => 
    ['Checkpoint', 'LORA', 'TextualInversion', 'Controlnet', 'Hypernetwork', 'AestheticGradient', 'Poses'].includes(tag)
  )
  
  return {
    modelType,
    trainedWords: app.features?.filter((f: string) => f !== modelType) || [],
    baseModel: 'Unknown',
    originalDescription: app.longDescription?.replace(/<!-- AI_METADATA:.+? -->/, '').trim()
  }
}
