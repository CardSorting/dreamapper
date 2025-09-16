import HeroSection from '@/components/HeroSection'
import AppCard from '@/components/AppCard'
import CategoryCard from '@/components/CategoryCard'
import { getApps, getCategories } from '@/lib/api'
import Link from 'next/link'
import { ArrowRight, TrendingUp, Sparkles } from 'lucide-react'

export default async function HomePage() {
  // Fetch data on the server
  const [featuredApps, categories, topCharts, newReleases] = await Promise.all([
    getApps({ type: 'featured' }),
    getCategories(),
    getApps({ type: 'top-charts' }),
    getApps({ type: 'new-releases' })
  ])
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSection />

      {/* Categories Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Browse by Category
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover apps organized by category to find exactly what you're looking for
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
          
          <div className="text-center mt-8">
            <Link 
              href="/categories" 
              className="btn-secondary inline-flex items-center space-x-2"
            >
              <span>View All Categories</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Apps Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4 flex items-center space-x-2">
                <Sparkles className="w-8 h-8 text-primary-600" />
                <span>Featured Apps</span>
              </h2>
              <p className="text-lg text-gray-600">
                Handpicked apps that we think you'll love
              </p>
            </div>
            <Link 
              href="/featured" 
              className="btn-secondary flex items-center space-x-2"
            >
              <span>View All</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredApps.map((app) => (
              <AppCard key={app.id} app={app} />
            ))}
          </div>
        </div>
      </section>

      {/* Top Charts Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4 flex items-center space-x-2">
                <TrendingUp className="w-8 h-8 text-primary-600" />
                <span>Top Charts</span>
              </h2>
              <p className="text-lg text-gray-600">
                The most popular apps right now
              </p>
            </div>
            <Link 
              href="/top-charts" 
              className="btn-secondary flex items-center space-x-2"
            >
              <span>View All</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {topCharts.slice(0, 6).map((app) => (
              <AppCard key={app.id} app={app} />
            ))}
          </div>
        </div>
      </section>

      {/* New Releases Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                New Releases
              </h2>
              <p className="text-lg text-gray-600">
                Fresh apps just added to the store
              </p>
            </div>
            <Link 
              href="/new-releases" 
              className="btn-secondary flex items-center space-x-2"
            >
              <span>View All</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {newReleases.slice(0, 8).map((app) => (
              <AppCard key={app.id} app={app} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
