import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { Star, Download, Share2, Heart, ArrowLeft, Shield, Clock, HardDrive } from 'lucide-react'
import { getApp } from '@/lib/api'
import { extractAIMetadata } from '@/lib/civitai'
import AppCard from '@/components/AppCard'
import AppScreenshots from '@/components/AppScreenshots'
import AppBackgroundSlider from '@/components/AppBackgroundSlider'
import ScreenshotCarousel from '@/components/ScreenshotCarousel'
import ReviewForm from '@/components/ReviewForm'
import InstallButton from '@/components/InstallButton'
import AppStoreStats from '@/components/AppStoreStats'

interface AppDetailPageProps {
  params: Promise<{
    id: string
  }>
}

export default async function AppDetailPage({ params }: AppDetailPageProps) {
  try {
    const { id } = await params
    const { app, reviews: appReviews, relatedApps } = await getApp(id)
    
    // Extract AI metadata and clean description
    const aiMetadata = extractAIMetadata(app)
    const cleanDescription = aiMetadata.originalDescription || app.longDescription.replace(/<!-- AI_METADATA:.+? -->/, '').trim()

    const formatRating = (rating: number) => {
      return rating.toFixed(1)
    }

    const formatReviewCount = (count: number) => {
      if (count >= 1000000) {
        return `${(count / 1000000).toFixed(1)}M`
      } else if (count >= 1000) {
        return `${(count / 1000).toFixed(1)}K`
      }
      return count.toString()
    }

    return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      {/* Breadcrumb Navigation */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-100 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            {/* Breadcrumb */}
            <nav className="flex items-center space-x-2 text-sm">
              <Link 
                href="/" 
                className="text-gray-600 hover:text-gray-900 transition-colors duration-200 font-medium"
              >
                Home
              </Link>
              <span className="text-gray-400">/</span>
              <Link 
                href={`/categories/${app.category.toLowerCase().replace(/\s+/g, '-')}`}
                className="text-gray-600 hover:text-gray-900 transition-colors duration-200 font-medium"
              >
                {app.category}
              </Link>
              <span className="text-gray-400">/</span>
              <span className="text-gray-900 font-semibold truncate max-w-xs">
                {app.name}
              </span>
            </nav>
            
            {/* Back Button (Mobile) */}
            <Link 
              href="/" 
              className="lg:hidden inline-flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-all duration-200 text-sm font-medium group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-200" />
              <span>Back</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="space-y-6">
            {/* App Header with Background Slider */}
            <div className="relative rounded-2xl shadow-xl overflow-hidden mb-8">
              {/* Background Screenshot Slider */}
              <AppBackgroundSlider screenshots={app.images} appName={app.name} />
              
              {/* App Info Overlay */}
              <div className="absolute inset-0 flex items-end">
                <div className="w-full p-6 lg:p-8">
                  <div className="flex items-end space-x-6">
                    {/* App Icon */}
                    <div className="relative w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 rounded-3xl overflow-hidden flex-shrink-0 shadow-2xl ring-4 ring-white/20 backdrop-blur-sm">
                      <Image
                        src={app.images[0] && app.images[0].trim() ? app.images[0] : '/placeholder-icon.png'}
                        alt={app.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    
                    {/* App Details */}
                    <div className="flex-1 min-w-0 text-white">
                      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-2 truncate drop-shadow-lg">
                        {app.name}
                      </h1>
                      <p className="text-white/90 mb-4 text-lg sm:text-xl font-medium drop-shadow-md">
                        {app.creator}
                      </p>
                      
                      <div className="flex items-center space-x-4 mb-6">
                        <div className="flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                          <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                          <span className="font-bold text-white text-lg">{formatRating(app.rating)}</span>
                        </div>
                        <span className="text-white/70">•</span>
                        <span className="text-white/80 text-sm">({formatReviewCount(app.ratingCount)} reviews)</span>
                        <span className="text-white/70">•</span>
                        <span className="text-white/80 text-sm">{app.category}</span>
                      </div>

                      <div className="flex items-center space-x-4">
                        <InstallButton 
                          app={app}
                        />
                        <button className="p-3 text-white/80 hover:text-white hover:bg-white/20 rounded-xl transition-all duration-200 group backdrop-blur-sm">
                          <Share2 className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" />
                        </button>
                        <button className="p-3 text-white/80 hover:text-white hover:bg-white/20 rounded-xl transition-all duration-200 group backdrop-blur-sm">
                          <Heart className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Screenshot Carousel */}
            <ScreenshotCarousel screenshots={app.images} appName={app.name} />

            {/* App Tags & Category */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <div className="w-1 h-6 bg-indigo-500 rounded-full mr-3"></div>
                Category & Tags
              </h2>
              <div className="flex flex-wrap gap-3">
                {/* Main Category */}
                <Link
                  href={`/categories/${app.category.toLowerCase().replace(/\s+/g, '-')}`}
                  className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-full text-sm font-semibold transition-all duration-200 hover:scale-105 hover:shadow-lg"
                >
                  <span className="mr-2">📱</span>
                  {app.category}
                </Link>
                
                {/* App Tags */}
                {app.tags && app.tags.map((tag, index) => (
                  <Link
                    key={index}
                    href={`/search?q=${encodeURIComponent(tag)}`}
                    className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-indigo-50 to-purple-50 hover:from-indigo-100 hover:to-purple-100 text-indigo-700 hover:text-indigo-800 rounded-full text-sm font-medium transition-all duration-200 hover:scale-105 hover:shadow-md border border-indigo-200 hover:border-indigo-300"
                  >
                    <span className="mr-2">🏷️</span>
                    {tag.charAt(0).toUpperCase() + tag.slice(1)}
                  </Link>
                ))}
              </div>
            </div>

            {/* Description - Enhanced */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-6">
              <div className="flex items-start space-x-4 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xl">📱</span>
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">About This App</h2>
                  <p className="text-gray-600 text-sm">Discover what makes this app special</p>
                </div>
              </div>
              <div className="prose prose-lg max-w-none">
                {/* AI Model Info */}
                {aiMetadata.modelType && (
                  <div className="mb-6 p-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg border border-purple-200">
                    <div className="flex items-center space-x-3 mb-3">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-800 border border-purple-200">
                        🤖 {aiMetadata.modelType}
                      </span>
                      {aiMetadata.baseModel && (
                        <span className="text-sm text-gray-600">
                          Base: {aiMetadata.baseModel}
                        </span>
                      )}
                    </div>
                    
                    {aiMetadata.trainedWords && aiMetadata.trainedWords.length > 0 && (
                      <div className="mb-3">
                        <h4 className="text-sm font-medium text-gray-700 mb-2">Trigger Words:</h4>
                        <div className="flex flex-wrap gap-2">
                          {aiMetadata.trainedWords.slice(0, 8).map((word, index) => (
                            <code key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded border">
                              {word}
                            </code>
                          ))}
                          {aiMetadata.trainedWords.length > 8 && (
                            <span className="text-xs text-gray-500 px-2 py-1">
                              +{aiMetadata.trainedWords.length - 8} more
                            </span>
                          )}
                        </div>
                      </div>
                    )}
                    
                    {aiMetadata.downloadUrl && (
                      <a 
                        href={aiMetadata.downloadUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-sm text-blue-600 hover:text-blue-800 font-medium"
                      >
                        <Download className="w-4 h-4 mr-1" />
                        Download Model File
                      </a>
                    )}
                  </div>
                )}
                
                <div 
                  className="text-gray-800 leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: cleanDescription }}
                />
              </div>
            </div>

            {/* Trained Words - Enhanced */}
            {app.trainedWords && app.trainedWords.length > 0 && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-6">
                <div className="flex items-start space-x-4 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-xl">⚡</span>
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Trigger Words</h2>
                    <p className="text-gray-600 text-sm">Keywords to use in your prompts</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {app.trainedWords.slice(0, 6).map((feature: string, index: number) => (
                    <div key={index} className="group p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border border-green-100 hover:border-green-200 transition-all duration-200 hover:shadow-md">
                      <div className="flex items-start space-x-3">
                        <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-white text-xs font-bold">{index + 1}</span>
                        </div>
                        <span className="text-gray-800 font-medium text-sm leading-relaxed">{feature}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* App Information - Enhanced */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-6">
              <div className="flex items-start space-x-4 mb-8">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xl">ℹ️</span>
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">App Information</h2>
                  <p className="text-gray-600 text-sm">Technical details and specifications</p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="group">
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 hover:shadow-lg transition-all duration-300 border border-blue-200 hover:border-blue-300">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                        <span className="text-white text-sm">💾</span>
                      </div>
                      <div className="text-xs text-blue-600 font-semibold uppercase tracking-wide">Size</div>
                    </div>
                    <div className="font-bold text-gray-900 text-xl group-hover:text-blue-700 transition-colors">{app.size}</div>
                  </div>
                </div>
                <div className="group">
                  <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6 hover:shadow-lg transition-all duration-300 border border-green-200 hover:border-green-300">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                        <span className="text-white text-sm">📂</span>
                      </div>
                      <div className="text-xs text-green-600 font-semibold uppercase tracking-wide">Category</div>
                    </div>
                    <div className="font-bold text-gray-900 text-xl group-hover:text-green-700 transition-colors">{app.category}</div>
                  </div>
                </div>
                {app.nsfw && (
                  <div className="group">
                    <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-6 hover:shadow-lg transition-all duration-300 border border-orange-200 hover:border-orange-300">
                      <div className="flex items-center space-x-3 mb-3">
                        <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
                          <span className="text-white text-sm">🔞</span>
                        </div>
                        <div className="text-xs text-orange-600 font-semibold uppercase tracking-wide">Content Rating</div>
                      </div>
                      <div className="font-bold text-gray-900 text-xl group-hover:text-orange-700 transition-colors">18+</div>
                    </div>
                  </div>
                )}
                <div className="group">
                  <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-6 hover:shadow-lg transition-all duration-300 border border-purple-200 hover:border-purple-300">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center">
                        <span className="text-white text-sm">🔢</span>
                      </div>
                      <div className="text-xs text-purple-600 font-semibold uppercase tracking-wide">Version</div>
                    </div>
                    <div className="font-bold text-gray-900 text-xl group-hover:text-purple-700 transition-colors">{app.version}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Reviews - Enhanced */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-6">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-xl">⭐</span>
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Reviews & Ratings</h2>
                    <p className="text-gray-600 text-sm">What users are saying about this app</p>
                  </div>
                </div>
                <button className="text-sm text-blue-600 hover:text-blue-700 font-medium px-4 py-2 rounded-lg hover:bg-blue-50 transition-all duration-200">
                  See All Reviews
                </button>
              </div>
              
              {appReviews.length > 0 ? (
                <div className="space-y-6">
                  {appReviews.slice(0, 2).map((review) => (
                    <div key={review.id} className="bg-gray-50 rounded-xl p-4 hover:bg-gray-100 transition-all duration-200">
                      <div className="flex items-start space-x-4">
                        <div className="relative w-10 h-10 rounded-full overflow-hidden bg-gray-200 ring-2 ring-white shadow-sm">
                          <Image
                            src={review.userAvatar}
                            alt={review.userName}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-3 mb-2">
                            <span className="font-semibold text-gray-900 text-base">{review.userName}</span>
                            <div className="flex items-center space-x-1">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`w-4 h-4 ${
                                    i < review.rating
                                      ? 'fill-yellow-400 text-yellow-400'
                                      : 'text-gray-300'
                                  }`}
                                />
                              ))}
                            </div>
                            <span className="text-xs text-gray-500">{review.date}</span>
                          </div>
                          <p className="text-gray-700 text-sm leading-relaxed">{review.content}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="text-4xl mb-4">⭐</div>
                  <p className="text-gray-500 text-base mb-4">No reviews yet</p>
                  <button className="text-sm text-blue-600 hover:text-blue-700 font-medium px-6 py-2 rounded-lg border border-blue-200 hover:bg-blue-50 transition-all duration-200">
                    Be the first to review
                  </button>
                </div>
              )}
            </div>

            {/* Related Apps - Enhanced */}
            {relatedApps.length > 0 && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
                <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                  <div className="w-1 h-6 bg-indigo-500 rounded-full mr-3"></div>
                  More from {app.category}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {relatedApps.slice(0, 6).map((relatedApp) => (
                    <div key={relatedApp.id} className="group flex items-center space-x-4 p-4 rounded-xl hover:bg-gray-50 transition-all duration-200 border border-gray-100 hover:border-gray-200 hover:shadow-sm">
                      <div className="relative w-14 h-14 rounded-2xl overflow-hidden flex-shrink-0 shadow-sm group-hover:shadow-md transition-shadow duration-200">
                        <Image
                          src={relatedApp.images[0] && relatedApp.images[0].trim() ? relatedApp.images[0] : '/placeholder-icon.png'}
                          alt={relatedApp.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-gray-900 text-sm truncate group-hover:text-blue-600 transition-colors">{relatedApp.name}</h4>
                        <p className="text-xs text-gray-500 truncate mt-1">{relatedApp.creator}</p>
                        <div className="flex items-center space-x-1 mt-2">
                          <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                          <span className="text-xs text-gray-600 font-medium">{relatedApp.rating.toFixed(1)}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
        </div>
      </div>
    </div>
    )
  } catch (error) {
    notFound()
  }
}
