'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Star, Download, Heart, Tag, Zap, FileText } from 'lucide-react'
import { extractAIMetadata } from '@/lib/civitai'

interface AIModelCardProps {
  model: {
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
  variant?: 'default' | 'compact' | 'featured'
}

export default function AIModelCard({ model, variant = 'default' }: AIModelCardProps) {
  const isCompact = variant === 'compact'
  const isFeatured = variant === 'featured'

  // Extract AI metadata from the model
  const aiMetadata = extractAIMetadata(model)
  const modelType = aiMetadata.modelType || model.modelType
  const trainedWords = aiMetadata.trainedWords || model.trainedWords || []

  const formatDownloadCount = (count: number) => {
    if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`
    if (count >= 1000) return `${(count / 1000).toFixed(1)}K`
    return count.toString()
  }

  const getModelTypeColor = (type?: string) => {
    const colors: Record<string, string> = {
      'Checkpoint': 'bg-purple-100 text-purple-800 border-purple-200',
      'LORA': 'bg-blue-100 text-blue-800 border-blue-200',
      'TextualInversion': 'bg-green-100 text-green-800 border-green-200',
      'Controlnet': 'bg-orange-100 text-orange-800 border-orange-200',
      'Hypernetwork': 'bg-pink-100 text-pink-800 border-pink-200',
      'AestheticGradient': 'bg-indigo-100 text-indigo-800 border-indigo-200',
      'Poses': 'bg-yellow-100 text-yellow-800 border-yellow-200'
    }
    return colors[type || ''] || 'bg-gray-100 text-gray-800 border-gray-200'
  }

  if (isCompact) {
    return (
      <Link href={`/app/${model.id}`} className="block group">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow">
          <div className="flex items-center space-x-3">
            <div className="relative w-12 h-12 flex-shrink-0">
              <Image
                src={model.icon}
                alt={model.name}
                fill
                className="rounded-lg object-cover"
                sizes="48px"
              />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-gray-900 truncate group-hover:text-blue-600">
                {model.name}
              </h3>
              <p className="text-sm text-gray-600 truncate">{model.developer}</p>
              <div className="flex items-center space-x-2 mt-1">
                {modelType && (
                  <span className={`px-2 py-0.5 text-xs font-medium rounded-full border ${getModelTypeColor(modelType)}`}>
                    {modelType}
                  </span>
                )}
                <div className="flex items-center text-xs text-gray-500">
                  <Download className="w-3 h-3 mr-1" />
                  {formatDownloadCount(model.downloadCount)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Link>
    )
  }

  return (
    <Link href={`/app/${model.id}`} className="block group">
      <div className={`bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-all duration-200 ${isFeatured ? 'ring-2 ring-blue-500 ring-opacity-50' : ''}`}>
        {/* Model Image */}
        <div className="relative aspect-square">
          <Image
            src={model.screenshots[0] || model.icon}
            alt={model.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-200"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          
          {/* Model Type Badge */}
          {modelType && (
            <div className="absolute top-2 left-2">
              <span className={`px-2 py-1 text-xs font-medium rounded-full border backdrop-blur-sm ${getModelTypeColor(modelType)}`}>
                {modelType}
              </span>
            </div>
          )}

          {/* Stats Overlay */}
          <div className="absolute bottom-2 right-2 flex items-center space-x-1 bg-black bg-opacity-60 text-white px-2 py-1 rounded text-xs">
            <Download className="w-3 h-3" />
            <span>{formatDownloadCount(model.downloadCount)}</span>
          </div>

          {isFeatured && (
            <div className="absolute top-2 right-2">
              <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-2 py-1 text-xs font-bold rounded-full">
                FEATURED
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          <div className="flex items-start justify-between mb-2">
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-gray-900 truncate group-hover:text-blue-600 mb-1">
                {model.name}
              </h3>
              <p className="text-sm text-gray-600 truncate">{model.developer}</p>
            </div>
            {model.rating > 0 && (
              <div className="flex items-center ml-2">
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                <span className="text-sm font-medium text-gray-700 ml-1">
                  {model.rating.toFixed(1)}
                </span>
              </div>
            )}
          </div>

          {/* Description */}
          <p className="text-sm text-gray-600 mb-3 line-clamp-2">
            {model.description}
          </p>

          {/* Trained Words */}
          {trainedWords && trainedWords.length > 0 && (
            <div className="mb-3">
              <div className="flex items-center text-xs text-gray-500 mb-1">
                <Zap className="w-3 h-3 mr-1" />
                Trigger Words:
              </div>
              <div className="flex flex-wrap gap-1">
                {trainedWords.slice(0, 3).map((word, index) => (
                  <span
                    key={index}
                    className="px-2 py-0.5 bg-blue-50 text-blue-700 text-xs rounded border border-blue-200"
                  >
                    {word}
                  </span>
                ))}
                {trainedWords.length > 3 && (
                  <span className="px-2 py-0.5 bg-gray-50 text-gray-500 text-xs rounded border border-gray-200">
                    +{trainedWords.length - 3}
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Tags */}
          {model.tags && model.tags.length > 0 && (
            <div className="mb-3">
              <div className="flex flex-wrap gap-1">
                {model.tags.slice(0, 3).map((tag, index) => (
                  <span
                    key={index}
                    className="px-2 py-0.5 bg-gray-50 text-gray-600 text-xs rounded border border-gray-200 flex items-center"
                  >
                    <Tag className="w-2.5 h-2.5 mr-1" />
                    {tag}
                  </span>
                ))}
                {model.tags.length > 3 && (
                  <span className="px-2 py-0.5 bg-gray-50 text-gray-500 text-xs rounded border border-gray-200">
                    +{model.tags.length - 3}
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Footer */}
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-3 text-gray-500">
              <span className="flex items-center">
                <FileText className="w-3 h-3 mr-1" />
                {model.size}
              </span>
              {model.version && model.version !== 'nanmb' && model.version !== '1.0' && (
                <span>v{model.version}</span>
              )}
            </div>
            
            <div className="flex items-center space-x-2">
              {model.reviewCount > 0 && (
                <span className="flex items-center text-gray-500">
                  <Heart className="w-3 h-3 mr-1" />
                  {model.reviewCount}
                </span>
              )}
              <span className="font-semibold text-green-600">
                {model.isFree ? 'Free' : `$${model.price}`}
              </span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}
