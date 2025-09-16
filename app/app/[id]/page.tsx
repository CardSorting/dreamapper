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
    <div className="min-h-screen bg-gray-50">
      {/* Back Button */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link 
            href="/" 
            className="inline-flex items-center space-x-2 text-gray-600 hover:text-primary-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* App Header */}
            <div className="card p-6">
              <div className="flex items-start space-x-6">
                <div className="relative w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0">
                  <Image
                    src={app.icon}
                    alt={app.name}
                    fill
                    className="object-cover"
                  />
                </div>
                
                <div className="flex-1">
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">{app.name}</h1>
                  <p className="text-lg text-gray-600 mb-4">{app.developer}</p>
                  
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="flex items-center space-x-2">
                      <div className="flex items-center space-x-1">
                        <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                        <span className="font-semibold text-lg">{formatRating(app.rating)}</span>
                      </div>
                      <span className="text-gray-500">({formatReviewCount(app.reviewCount)})</span>
                    </div>
                    <span className="text-gray-500">•</span>
                    <span className="text-gray-600">{app.category}</span>
                    <span className="text-gray-500">•</span>
                    <span className="text-gray-600">{app.ageRating}</span>
                  </div>

                  <div className="flex items-center space-x-4">
                    <InstallButton 
                      app={app}
                    />
                    <button className="btn-secondary flex items-center space-x-2">
                      <Share2 className="w-4 h-4" />
                      <span>Share</span>
                    </button>
                    <button className="btn-secondary flex items-center space-x-2">
                      <Heart className="w-4 h-4" />
                      <span>Wishlist</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Screenshots */}
            <AppScreenshots screenshots={app.screenshots} appName={app.name} />

            {/* Description */}
            <div className="card p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">About This App</h2>
              <p className="text-gray-700 leading-relaxed">{app.longDescription}</p>
            </div>

            {/* Features */}
            <div className="card p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Features</h2>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {app.features.map((feature, index) => (
                  <li key={index} className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Reviews */}
            <div className="card p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900">Reviews</h2>
                <button className="btn-secondary text-sm">
                  Write a Review
                </button>
              </div>
              
              {appReviews.length > 0 ? (
                <div className="space-y-6">
                  {appReviews.map((review) => (
                    <div key={review.id} className="border-b border-gray-200 pb-6 last:border-b-0">
                      <div className="flex items-start space-x-3">
                        <div className="relative w-10 h-10 rounded-full overflow-hidden">
                          <Image
                            src={review.userAvatar}
                            alt={review.userName}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <span className="font-semibold text-gray-900">{review.userName}</span>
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
                            <span className="text-sm text-gray-500">{review.date}</span>
                          </div>
                          <h3 className="font-medium text-gray-900 mb-1">{review.title}</h3>
                          <p className="text-gray-700">{review.content}</p>
                          <div className="flex items-center space-x-4 mt-3">
                            <button className="text-sm text-gray-500 hover:text-primary-600 transition-colors">
                              Helpful ({review.helpful})
                            </button>
                            <button className="text-sm text-gray-500 hover:text-primary-600 transition-colors">
                              Reply
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="text-4xl mb-4">⭐</div>
                  <p className="text-gray-500 mb-4">No reviews yet. Be the first to review this app!</p>
                  <button className="btn-primary">
                    Write the First Review
                  </button>
                </div>
              )}
            </div>

            {/* Review Form */}
            <ReviewForm />

            {/* App Statistics */}
            <AppStoreStats appId={app.id} />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* App Info */}
            <div className="card p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">App Information</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Version</span>
                  <span className="font-medium">{app.version}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Size</span>
                  <span className="font-medium">{app.size}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Category</span>
                  <span className="font-medium">{app.category}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Age Rating</span>
                  <span className="font-medium">{app.ageRating}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Last Updated</span>
                  <span className="font-medium">{new Date(app.lastUpdated).toLocaleDateString()}</span>
                </div>
              </div>
            </div>

            {/* Related Apps */}
            {relatedApps.length > 0 && (
              <div className="card p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">More from {app.category}</h3>
                <div className="space-y-4">
                  {relatedApps.map((relatedApp) => (
                    <AppCard key={relatedApp.id} app={relatedApp} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
    )
  } catch (error) {
    notFound()
  }
}
