import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Star, Download } from 'lucide-react'
import { getApps } from '@/lib/api'

export default async function HeroSection() {
  const featuredApps = await getApps({ type: 'featured' })
  const featuredApp = featuredApps[0]
  
  if (!featuredApp) {
    return null
  }

  return (
    <section className="bg-gradient-to-br from-primary-50 to-primary-100 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Discover Amazing
                <span className="text-primary-600 block">Apps</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-lg">
                Find the perfect apps for your devices. From productivity tools to entertainment, 
                we have everything you need.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/categories" className="btn-primary text-lg px-8 py-3 flex items-center justify-center space-x-2">
                <span>Browse Categories</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="/featured" className="btn-secondary text-lg px-8 py-3">
                View Featured
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-600">10K+</div>
                <div className="text-sm text-gray-600">Apps Available</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-600">50M+</div>
                <div className="text-sm text-gray-600">Downloads</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-600">4.8★</div>
                <div className="text-sm text-gray-600">Average Rating</div>
              </div>
            </div>
          </div>

          {/* Featured App Showcase */}
          <div className="relative">
            <div className="card p-8 bg-white/80 backdrop-blur-sm">
              <div className="text-center space-y-4">
                <div className="text-sm font-medium text-primary-600 uppercase tracking-wide">
                  Featured App
                </div>
                <div className="relative w-24 h-24 mx-auto rounded-2xl overflow-hidden">
                  <Image
                    src={featuredApp.images && featuredApp.images[0] && featuredApp.images[0].trim() ? featuredApp.images[0] : '/placeholder-icon.png'}
                    alt={featuredApp.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{featuredApp.name}</h3>
                  <p className="text-gray-600">{featuredApp.developer}</p>
                </div>
                <div className="flex items-center justify-center space-x-2">
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">{featuredApp.rating}</span>
                  </div>
                  <span className="text-gray-500">•</span>
                  <span className="text-gray-500">{featuredApp.category}</span>
                </div>
                <p className="text-sm text-gray-600 line-clamp-2">
                  {featuredApp.description}
                </p>
                <Link 
                  href={`/app/${featuredApp.id}`}
                  className="btn-primary w-full flex items-center justify-center space-x-2"
                >
                  <Download className="w-4 h-4" />
                  <span>{featuredApp.isFree ? 'Download Free' : `$${featuredApp.price}`}</span>
                </Link>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary-200 rounded-full opacity-20"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary-300 rounded-full opacity-10"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
