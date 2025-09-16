import AppCard from '@/components/AppCard'
import { getApps } from '@/lib/api'

export default async function FeaturedPage() {
  const featuredApps = await getApps({ type: 'featured' })
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Featured Apps
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Handpicked apps that we think you'll love. These are our top recommendations.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredApps.map((app) => (
            <AppCard key={app.id} app={app} />
          ))}
        </div>
      </div>
    </div>
  )
}
