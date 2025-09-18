import { getApps } from '@/lib/api'
import { Star, Download, Award, Sparkles, Calendar, User, ArrowRight, ExternalLink, Clock, Tag } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import ExpandableText from '@/components/ExpandableText'

export default async function FeaturedPage() {
  // Get the first featured app for the main article
  const featuredApps = await getApps({ type: 'featured' })
  const featuredApp = featuredApps[0]

  if (!featuredApp) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">No Featured App Available</h1>
          <p className="text-gray-600">Please check back later for our featured app of the week.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Article Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Article Meta */}
          <div className="flex items-center space-x-4 text-sm text-gray-500 mb-6">
            <span className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full font-semibold uppercase tracking-wide text-xs">
              Featured App
            </span>
            <span>•</span>
            <span>{new Date().toLocaleDateString('en-US', { 
              weekday: 'long',
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}</span>
            <span>•</span>
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>5 min read</span>
            </div>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
            {featuredApp.name}: A Deep Dive into Excellence
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-gray-600 leading-relaxed mb-8">
            Our editorial team takes a comprehensive look at this week's featured app, 
            exploring what makes it stand out in the competitive {featuredApp.category} space.
          </p>

          {/* Author Info */}
          <div className="flex items-center space-x-4 pb-6 border-b border-gray-200">
            <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
              <User className="w-6 h-6 text-primary-600" />
            </div>
            <div>
              <div className="font-semibold text-gray-900">Editorial Team</div>
              <div className="text-sm text-gray-600">App Store Curators</div>
            </div>
            <div className="ml-auto flex items-center space-x-2 bg-yellow-50 border border-yellow-200 px-4 py-2 rounded-full">
              <Award className="w-4 h-4 text-yellow-600" />
              <span className="text-sm font-semibold text-yellow-800">Editor's Choice</span>
            </div>
          </div>
        </div>
      </header>

      {/* Article Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* App Hero Section */}
        <section className="mb-16">
          <div className="flex flex-col lg:flex-row lg:items-start lg:space-x-12">
            {/* App Icon and Basic Info */}
            <div className="lg:w-1/3 mb-8 lg:mb-0">
              <div className="bg-white border border-gray-200 rounded-3xl p-8 shadow-lg">
                <div className="w-32 h-32 bg-gray-100 rounded-3xl flex items-center justify-center overflow-hidden shadow-xl mx-auto mb-6">
                  {featuredApp.images && featuredApp.images[0] && featuredApp.images[0].trim() ? (
                    <Image 
                      src={featuredApp.images[0]} 
                      alt={featuredApp.name}
                      width={128}
                      height={128}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-20 h-20 bg-primary-100 rounded-2xl flex items-center justify-center">
                      <span className="text-primary-600 font-bold text-3xl">
                        {featuredApp.name.charAt(0)}
                      </span>
                    </div>
                  )}
                </div>
                
                <div className="text-center">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">{featuredApp.name}</h2>
                  <p className="text-lg text-gray-600 mb-4">by {featuredApp.developer}</p>
                  
                  <div className="flex items-center justify-center space-x-2 mb-4">
                    <div className="flex items-center space-x-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star 
                          key={star} 
                          className={`w-5 h-5 ${
                            star <= (featuredApp.averageRating || featuredApp.rating) 
                              ? 'text-yellow-500 fill-current' 
                              : 'text-gray-300'
                          }`} 
                        />
                      ))}
                    </div>
                    <span className="text-lg font-semibold text-gray-900">
                      {(featuredApp.averageRating || featuredApp.rating).toFixed(1)}
                    </span>
                  </div>
                  
                  <div className="text-sm text-gray-600 mb-6">
                    {featuredApp.ratingCount?.toLocaleString() || featuredApp.reviewCount.toLocaleString()} reviews
                  </div>

                  <div className="space-y-3">
                    <Link 
                      href={`/app/${featuredApp.id}`}
                      className="w-full bg-primary-600 text-white hover:bg-primary-700 font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center space-x-2"
                    >
                      <span>View Full Details</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <button className="w-full bg-gray-100 text-gray-700 hover:bg-gray-200 font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center space-x-2">
                      <span>Download</span>
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Article Content */}
            <div className="lg:w-2/3">
              <article className="prose prose-lg max-w-none">
                {/* Introduction */}
                <div className="mb-8">
                  <p className="text-xl text-gray-700 leading-relaxed mb-6">
                    In today's saturated app market, finding truly exceptional applications can feel like searching for a needle in a haystack. 
                    That's why our editorial team has carefully selected <strong>{featuredApp.name}</strong> as this week's featured app—a standout 
                    example of innovation, design excellence, and user-centric development in the {featuredApp.category} category.
                  </p>
                  
                  <div className="bg-blue-50 border-l-4 border-blue-500 pl-6 py-4 rounded-r-lg mb-8">
                    <p className="text-lg text-blue-800 italic">
                      "What sets {featuredApp.name} apart isn't just its impressive {featuredApp.averageRating || featuredApp.rating}-star rating, 
                      but its thoughtful approach to solving real user problems with elegant design and intuitive functionality."
                    </p>
                    <cite className="text-sm text-blue-600 mt-2 block">— Editorial Team</cite>
                  </div>
                </div>

                {/* App Description */}
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">What Makes It Special</h3>
                  <div className="text-lg text-gray-700 leading-relaxed">
                    <ExpandableText 
                      text={featuredApp.description}
                      maxLength={400}
                      className="text-gray-700 leading-relaxed"
                    />
                  </div>
                </div>

                {/* Key Features */}
                {featuredApp.features && featuredApp.features.length > 0 && (
                  <div className="mb-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-6">Key Features</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {featuredApp.features.slice(0, 6).map((feature, index) => (
                        <div key={index} className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg">
                          <div className="w-2 h-2 bg-primary-500 rounded-full flex-shrink-0 mt-2"></div>
                          <span className="text-gray-700 font-medium">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Screenshots */}
                {featuredApp.screenshots && featuredApp.screenshots.length > 0 && (
                  <div className="mb-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-6">App Screenshots</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {featuredApp.screenshots.slice(0, 3).map((screenshot, index) => (
                        <div key={index} className="aspect-[9/16] bg-gray-100 rounded-xl overflow-hidden shadow-lg">
                          <Image 
                            src={screenshot} 
                            alt={`${featuredApp.name} screenshot ${index + 1}`}
                            width={200}
                            height={355}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Editorial Analysis */}
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Editorial Analysis</h3>
                  <div className="bg-gradient-to-r from-green-50 to-blue-50 border border-green-200 rounded-xl p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <Award className="w-6 h-6 text-green-600" />
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-gray-900 mb-3">Why We Chose This App</h4>
                        <div className="text-gray-700 leading-relaxed">
                          <ExpandableText 
                            text={featuredApp.longDescription}
                            maxLength={500}
                            className="text-gray-700 leading-relaxed"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Tags */}
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Related Tags</h3>
                  <div className="flex flex-wrap gap-2">
                    {featuredApp.tags.slice(0, 8).map((tag, index) => (
                      <span key={index} className="flex items-center space-x-1 px-3 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
                        <Tag className="w-3 h-3" />
                        <span>{tag}</span>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Conclusion */}
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Final Verdict</h3>
                  <p className="text-lg text-gray-700 leading-relaxed mb-6">
                    {featuredApp.name} represents the gold standard for mobile applications in the {featuredApp.category} category. 
                    With its impressive user ratings, innovative features, and thoughtful design, it's an app that truly deserves 
                    the "Featured" designation. Whether you're a casual user or a power user, this app delivers on its promises 
                    and provides genuine value to its users.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link 
                      href={`/app/${featuredApp.id}`}
                      className="bg-primary-600 text-white hover:bg-primary-700 font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center space-x-2"
                    >
                      <span>View Full Details</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link 
                      href={`/categories/${featuredApp.category.toLowerCase()}`}
                      className="bg-gray-100 text-gray-700 hover:bg-gray-200 font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center space-x-2"
                    >
                      <span>Browse {featuredApp.category} Apps</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>
      </main>

      {/* Article Footer */}
      <footer className="bg-gray-50 border-t border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-primary-600" />
              </div>
              <div>
                <div className="font-semibold text-gray-900">Editorial Team</div>
                <div className="text-sm text-gray-600">App Store Curators</div>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">Share this article:</span>
              <div className="flex space-x-2">
                <button className="px-4 py-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors">
                  <span className="text-sm font-medium">Twitter</span>
                </button>
                <button className="px-4 py-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors">
                  <span className="text-sm font-medium">Facebook</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}