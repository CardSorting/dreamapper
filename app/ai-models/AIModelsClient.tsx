'use client'

import { useState, useEffect } from 'react'
import { Search, Filter, Grid3X3, List, ChevronDown, Loader2 } from 'lucide-react'
import AIModelCard from '@/components/AIModelCard'
import { extractAIMetadata } from '@/lib/civitai'

interface AIModel {
  id: string
  name: string
  developer: string
  category: string
  rating: number
  reviewCount: number
  price: number
  isFree: boolean
  icon: string
  screenshots: string[]
  description: string
  version: string
  size: string
  tags: string[]
  downloadCount: number
  modelType?: string
  trainedWords?: string[]
  baseModel?: string
  civitaiId?: number
}

const MODEL_TYPES = [
  { value: 'all', label: 'All Types' },
  { value: 'Checkpoint', label: 'Checkpoints' },
  { value: 'LORA', label: 'LoRA' },
  { value: 'TextualInversion', label: 'Textual Inversion' },
  { value: 'Controlnet', label: 'ControlNet' },
  { value: 'Hypernetwork', label: 'Hypernetwork' },
  { value: 'AestheticGradient', label: 'Aesthetic Gradient' },
  { value: 'Poses', label: 'Poses' }
]

const SORT_OPTIONS = [
  { value: 'Most Downloaded', label: 'Most Downloaded' },
  { value: 'Highest Rated', label: 'Highest Rated' },
  { value: 'Newest', label: 'Newest' }
]

export default function AIModelsClient() {
  const [models, setModels] = useState<AIModel[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedType, setSelectedType] = useState('all')
  const [sortBy, setSortBy] = useState('Most Downloaded')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)
  const [loadingMore, setLoadingMore] = useState(false)

  const fetchModels = async (reset = false) => {
    try {
      if (reset) {
        setLoading(true)
        setPage(1)
      } else {
        setLoadingMore(true)
      }

      const params = new URLSearchParams({
        action: 'models',
        limit: '20',
        page: reset ? '1' : page.toString(),
        sort: sortBy,
        nsfw: 'false'
      })

      if (searchQuery) params.set('query', searchQuery)
      if (selectedType !== 'all') params.set('type', selectedType)

      const response = await fetch(`/api/civitai?${params}`)
      if (!response.ok) throw new Error('Failed to fetch models')

      const data = await response.json()
      
      if (data.items) {
        // Convert CivitAI models to our app format
        const convertedModels = data.items.map((model: any) => {
          const latestVersion = model.modelVersions?.[0]
          const primaryImage = latestVersion?.images?.find((img: any) => !img.nsfw) || latestVersion?.images?.[0]
          const screenshots = latestVersion?.images?.filter((img: any) => !img.nsfw).map((img: any) => img.url) || []
          
          // Create AI metadata
          const aiMetadata = {
            modelType: model.type,
            trainedWords: latestVersion?.trainedWords || [],
            baseModel: 'Stable Diffusion',
            civitaiId: model.id,
            civitaiVersionId: latestVersion?.id,
            downloadUrl: latestVersion?.downloadUrl,
            originalDescription: model.description
          }

          // Store metadata in longDescription
          const longDescription = `${model.description || ''}\n\n<!-- AI_METADATA:${JSON.stringify(aiMetadata)} -->`

          return {
            id: model.id.toString(),
            name: model.name,
            developer: model.creator?.username || 'CivitAI Creator',
            category: getCategoryFromType(model.type),
            rating: model.stats?.rating || 0,
            reviewCount: model.stats?.ratingCount || 0,
            price: 0,
            isFree: true,
            icon: primaryImage?.url || '/placeholder-icon.png',
            screenshots: screenshots.length > 0 ? screenshots : [primaryImage?.url || '/placeholder-screenshot.png'],
            description: `${model.type} • ${model.description?.replace(/<[^>]*>/g, '').substring(0, 150)}...` || '',
            longDescription,
            version: latestVersion?.name || '1.0',
            size: formatFileSize(latestVersion?.files?.[0]?.sizeKb || 0),
            tags: [...(model.tags || []), model.type],
            downloadCount: model.stats?.downloadCount || 0,
            features: [model.type, ...(latestVersion?.trainedWords || []).slice(0, 4)],
            // Legacy fields for compatibility
            modelType: model.type,
            trainedWords: latestVersion?.trainedWords || [],
            baseModel: 'Stable Diffusion',
            civitaiId: model.id
          }
        })

        if (reset) {
          setModels(convertedModels)
        } else {
          setModels(prev => [...prev, ...convertedModels])
        }

        setHasMore(data.metadata?.nextPage != null)
        if (!reset) setPage(prev => prev + 1)
      }

      setError(null)
    } catch (err) {
      setError('Failed to load AI models. Please try again.')
      console.error('Error fetching models:', err)
    } finally {
      setLoading(false)
      setLoadingMore(false)
    }
  }

  const getCategoryFromType = (type: string) => {
    const categoryMap: Record<string, string> = {
      'Checkpoint': 'AI Models',
      'LORA': 'Style Transfer',
      'TextualInversion': 'Text Effects',
      'Controlnet': 'Image Control',
      'Hypernetwork': 'AI Models',
      'AestheticGradient': 'Style Transfer',
      'Poses': 'Animation'
    }
    return categoryMap[type] || 'AI Models'
  }

  const formatFileSize = (sizeKb: number) => {
    if (sizeKb === 0) return 'Unknown'
    const sizeMB = sizeKb / 1024
    if (sizeMB >= 1024) {
      return `${(sizeMB / 1024).toFixed(1)}GB`
    }
    return `${sizeMB.toFixed(0)}MB`
  }

  useEffect(() => {
    fetchModels(true)
  }, [selectedType, sortBy, searchQuery])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    fetchModels(true)
  }

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
          <span className="ml-2 text-gray-600">Loading AI models...</span>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-12">
          <p className="text-red-600 mb-4">{error}</p>
          <button
            onClick={() => fetchModels(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
        <form onSubmit={handleSearch} className="flex flex-col lg:flex-row gap-4 mb-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search AI models..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>
          
          <div className="flex gap-4">
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              {MODEL_TYPES.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </form>

        <div className="flex items-center justify-between">
          <p className="text-gray-600">
            {models.length} models found
          </p>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-blue-100 text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
            >
              <Grid3X3 className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-blue-100 text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
            >
              <List className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Models Grid */}
      {models.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600 mb-4">No models found matching your criteria.</p>
          <button
            onClick={() => {
              setSearchQuery('')
              setSelectedType('all')
              fetchModels(true)
            }}
            className="text-blue-600 hover:text-blue-700"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <>
          <div className={viewMode === 'grid' 
            ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6' 
            : 'space-y-4'
          }>
            {models.map((model) => (
              <AIModelCard
                key={model.id}
                model={model}
                variant={viewMode === 'list' ? 'compact' : 'default'}
              />
            ))}
          </div>

          {/* Load More */}
          {hasMore && (
            <div className="text-center mt-8">
              <button
                onClick={() => fetchModels(false)}
                disabled={loadingMore}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center mx-auto"
              >
                {loadingMore ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                    Loading...
                  </>
                ) : (
                  <>
                    Load More Models
                    <ChevronDown className="w-4 h-4 ml-2" />
                  </>
                )}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  )
}
