export default function LoadingSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="card p-4">
        <div className="flex items-start space-x-3">
          {/* App Icon Skeleton */}
          <div className="w-16 h-16 bg-gray-300 rounded-xl"></div>
          
          {/* App Info Skeleton */}
          <div className="flex-1 space-y-2">
            <div className="h-4 bg-gray-300 rounded w-3/4"></div>
            <div className="h-3 bg-gray-300 rounded w-1/2"></div>
            <div className="h-3 bg-gray-300 rounded w-1/4"></div>
            <div className="h-3 bg-gray-300 rounded w-full"></div>
            <div className="h-3 bg-gray-300 rounded w-2/3"></div>
          </div>
          
          {/* Button Skeleton */}
          <div className="w-16 h-8 bg-gray-300 rounded"></div>
        </div>
      </div>
    </div>
  )
}

export function CategorySkeleton() {
  return (
    <div className="animate-pulse">
      <div className="card p-6 text-center">
        <div className="w-12 h-12 bg-gray-300 rounded-full mx-auto mb-3"></div>
        <div className="h-4 bg-gray-300 rounded w-3/4 mx-auto mb-1"></div>
        <div className="h-3 bg-gray-300 rounded w-1/2 mx-auto"></div>
      </div>
    </div>
  )
}

export function HeroSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="bg-gradient-to-br from-gray-200 to-gray-300 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="h-12 bg-gray-300 rounded w-3/4"></div>
                <div className="h-8 bg-gray-300 rounded w-1/2"></div>
                <div className="h-6 bg-gray-300 rounded w-full"></div>
                <div className="h-6 bg-gray-300 rounded w-2/3"></div>
              </div>
              <div className="flex space-x-4">
                <div className="h-12 bg-gray-300 rounded w-32"></div>
                <div className="h-12 bg-gray-300 rounded w-24"></div>
              </div>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-8">
              <div className="w-24 h-24 bg-gray-300 rounded-2xl mx-auto mb-4"></div>
              <div className="h-6 bg-gray-300 rounded w-1/2 mx-auto mb-2"></div>
              <div className="h-4 bg-gray-300 rounded w-1/3 mx-auto mb-4"></div>
              <div className="h-4 bg-gray-300 rounded w-full mb-2"></div>
              <div className="h-4 bg-gray-300 rounded w-2/3 mb-4"></div>
              <div className="h-10 bg-gray-300 rounded w-full"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
