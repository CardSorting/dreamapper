import RankingChart from '@/components/RankingChart'
import { getApps } from '@/lib/api'

export default async function TopChartsPage() {
  // Fetch all the data needed for different ranking types
  const [topCharts, featuredApps, newReleases] = await Promise.all([
    getApps({ type: 'top-charts' }),
    getApps({ type: 'featured' }),
    getApps({ type: 'new-releases' })
  ])

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            App Rankings
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover the best apps across different categories and criteria
          </p>
        </div>
        
        <RankingChart 
          topCharts={topCharts} 
          featuredApps={featuredApps} 
          newReleases={newReleases} 
        />
      </div>
    </div>
  )
}
