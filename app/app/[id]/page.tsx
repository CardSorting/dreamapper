import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { Star, Download, Share2, Heart, ArrowLeft, Shield, Clock, HardDrive } from 'lucide-react'
import { getApp } from '@/lib/api'
import AppCard from '@/components/AppCard'
import AppScreenshots from '@/components/AppScreenshots'
import ReviewForm from '@/components/ReviewForm'
import InstallButton from '@/components/InstallButton'
import AppStoreStats from '@/components/AppStoreStats'

interface AppDetailPageProps {
  params: {
    id: string
  }
}

export default async function AppDetailPage({ params }: AppDetailPageProps) {
  try {
    const { app, reviews: appReviews, relatedApps } = await getApp(params.id)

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
    <div className="min-h-screen bg-white">
      {/* Back Button */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <Link 
            href="/" 
            className="inline-flex items-center space-x-2 text-gray-500 hover:text-gray-700 transition-colors text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </Link>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="space-y-6">
            {/* App Header - Simplified */}
            <div className="flex items-start space-x-4 pb-6 border-b border-gray-100">
              <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden flex-shrink-0 shadow-sm">
                <Image
                  src={app.icon}
                  alt={app.name}
                  fill
                  className="object-cover"
                />
              </div>
              
              <div className="flex-1 min-w-0">
                <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-1 truncate">{app.name}</h1>
                <p className="text-gray-600 mb-3 text-sm sm:text-base">{app.developer}</p>
                
                <div className="flex items-center space-x-3 mb-4">
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold text-gray-900 text-sm sm:text-base">{formatRating(app.rating)}</span>
                  </div>
                  <span className="text-gray-400">•</span>
                  <span className="text-gray-500 text-xs sm:text-sm">({formatReviewCount(app.reviewCount)} reviews)</span>
                </div>

                <div className="flex items-center space-x-3">
                  <InstallButton 
                    app={app}
                  />
                  <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                    <Share2 className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                  <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                    <Heart className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Screenshots - More prominent */}
            <div className="mb-6">
              <AppScreenshots screenshots={app.screenshots} appName={app.name} />
            </div>

            {/* Description - Simplified */}
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-3">About This App</h2>
              <p className="text-gray-600 leading-relaxed text-sm">{app.longDescription}</p>
            </div>

            {/* Key Features - Simplified */}
            {app.features.length > 0 && (
              <div className="mb-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-3">What's New</h2>
                <ul className="space-y-2">
                  {app.features.slice(0, 3).map((feature, index) => (
                    <li key={index} className="flex items-start space-x-2 text-sm text-gray-600">
                      <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 flex-shrink-0"></div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* App Information - Moved from sidebar */}
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-3">App Information</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="text-xs text-gray-500 mb-1">Size</div>
                  <div className="font-medium text-gray-900 text-sm">{app.size}</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="text-xs text-gray-500 mb-1">Category</div>
                  <div className="font-medium text-gray-900 text-sm">{app.category}</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="text-xs text-gray-500 mb-1">Age Rating</div>
                  <div className="font-medium text-gray-900 text-sm">{app.ageRating}</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="text-xs text-gray-500 mb-1">Version</div>
                  <div className="font-medium text-gray-900 text-sm">{app.version}</div>
                </div>
              </div>
            </div>

            {/* Reviews - Simplified */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Reviews & Ratings</h2>
                <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                  See All
                </button>
              </div>
              
              {appReviews.length > 0 ? (
                <div className="space-y-4">
                  {appReviews.slice(0, 2).map((review) => (
                    <div key={review.id} className="border-b border-gray-100 pb-4 last:border-b-0">
                      <div className="flex items-start space-x-3">
                        <div className="relative w-8 h-8 rounded-full overflow-hidden bg-gray-200">
                          <Image
                            src={review.userAvatar}
                            alt={review.userName}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-2 mb-1">
                            <span className="font-medium text-gray-900 text-sm">{review.userName}</span>
                            <div className="flex items-center space-x-1">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`w-3 h-3 ${
                                    i < review.rating
                                      ? 'fill-yellow-400 text-yellow-400'
                                      : 'text-gray-300'
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                          <p className="text-gray-600 text-sm line-clamp-2">{review.content}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-6">
                  <div className="text-2xl mb-2">⭐</div>
                  <p className="text-gray-500 text-sm mb-3">No reviews yet</p>
                  <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                    Be the first to review
                  </button>
                </div>
              )}
            </div>

            {/* Related Apps - Moved from sidebar */}
            {relatedApps.length > 0 && (
              <div className="mb-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">More from {app.category}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {relatedApps.slice(0, 6).map((relatedApp) => (
                    <div key={relatedApp.id} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors border border-gray-100">
                      <div className="relative w-12 h-12 rounded-xl overflow-hidden flex-shrink-0">
                        <Image
                          src={relatedApp.icon}
                          alt={relatedApp.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-gray-900 text-sm truncate">{relatedApp.name}</h4>
                        <p className="text-xs text-gray-500 truncate">{relatedApp.developer}</p>
                        <div className="flex items-center space-x-1 mt-1">
                          <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                          <span className="text-xs text-gray-600">{relatedApp.rating.toFixed(1)}</span>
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
