import { getApps } from '@/lib/api'
import { Star, Download, Award, Sparkles, Calendar, User, ArrowRight, ExternalLink } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import ExpandableText from '@/components/ExpandableText'

export default async function FeaturedPage() {
  // Fetch featured apps data
  const featuredApps = await getApps({ type: 'featured' })

  // Editorial content sections
  const editorialSections = [
    {
      id: 'intro',
      title: 'Discover Your Next Favorite App',
      content: 'Our editorial team carefully curates the most innovative, useful, and beautifully designed apps from across the digital landscape. Each featured app represents excellence in its category, offering users exceptional experiences that go beyond the ordinary.',
      type: 'intro'
    },
    {
      id: 'trends',
      title: 'What Makes an App Featured?',
      content: 'Featured apps are selected based on several key criteria: innovative design, exceptional user experience, positive community feedback, regular updates, and overall impact on users\' daily lives. We look for apps that push boundaries and set new standards in their respective categories.',
      type: 'insight'
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Editorial Header */}
      <div className="bg-white border-b-2 border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top Bar */}
          <div className="flex items-center justify-between py-3 border-b border-gray-100">
            <div className="flex items-center space-x-6 text-xs text-gray-500 uppercase tracking-wider">
              <span>App Store</span>
              <span>•</span>
              <span>Editorial</span>
              <span>•</span>
              <span>{new Date().toLocaleDateString('en-US', { 
                weekday: 'long',
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}</span>
            </div>
            <div className="text-xs text-gray-500">
              Updated {new Date().toLocaleTimeString('en-US', { 
                hour: '2-digit', 
                minute: '2-digit' 
              })}
            </div>
          </div>
          
          {/* Main Header */}
          <div className="py-6 md:py-8">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
              <div className="flex-1 mb-6 lg:mb-0">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-8 h-8 bg-gradient-to-r from-primary-500 to-purple-600 rounded-lg flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-sm font-semibold text-primary-600 uppercase tracking-wide">Featured</span>
                </div>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 tracking-tight leading-tight mb-4">
                  Featured Apps
                </h1>
                <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                  Our editorial team's handpicked selection of exceptional mobile applications that represent the pinnacle of design, innovation, and user experience in today's digital landscape.
                </p>
              </div>
              <div className="lg:text-right lg:ml-8">
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm font-semibold text-gray-900">Editorial Team</p>
                  <p className="text-xs text-gray-600 mb-2">App Store Curators</p>
                  <div className="text-xs text-gray-500">
                    <p>Senior Editor: Sarah Chen</p>
                    <p>Mobile Tech Specialist</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Editorial Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8">
          {/* Main Content Area */}
          <div className="lg:col-span-3">
            {/* Editorial Introduction */}
            <article className="mb-12 md:mb-16">
              <div className="bg-gradient-to-r from-gray-50 to-white border-l-4 border-primary-500 pl-4 md:pl-8 pr-4 md:pr-8 py-6 md:py-8 rounded-r-lg">
                <div className="flex flex-col sm:flex-row sm:items-start space-y-4 sm:space-y-0 sm:space-x-4 mb-6">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <User className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2 leading-tight">
                      {editorialSections[0]?.title}
                    </h2>
                    <div className="flex flex-wrap items-center gap-2 md:gap-4 text-sm text-gray-500">
                      <span>By Editorial Team</span>
                      <span>•</span>
                      <span>{new Date().toLocaleDateString('en-US', { 
                        month: 'short', 
                        day: 'numeric' 
                      })}</span>
                      <span>•</span>
                      <span>5 min read</span>
                    </div>
                  </div>
                </div>
                
                <div className="prose prose-lg max-w-none">
                  <p className="text-lg text-gray-700 leading-relaxed mb-4 font-medium">
                    {editorialSections[0]?.content}
                  </p>
                  
                  {/* Pull Quote */}
                  <blockquote className="border-l-4 border-primary-300 pl-4 md:pl-6 py-4 my-6 md:my-8 bg-primary-50 rounded-r-lg">
                    <p className="text-lg md:text-xl font-semibold text-gray-800 italic leading-relaxed">
                      "Each featured app represents excellence in its category, offering users exceptional experiences that go beyond the ordinary."
                    </p>
                    <cite className="text-sm text-gray-600 mt-2 block">— Editorial Team</cite>
                  </blockquote>
                </div>
              </div>
            </article>

            {/* Featured Apps */}
            <div className="space-y-20 md:space-y-32">
              {featuredApps.map((app, index) => (
                <article key={app.id} className="relative">
                  {/* Article Separator */}
                  {index > 0 && (
                    <div className="mb-12 md:mb-16">
                      <div className="flex items-center justify-center">
                        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
                        <div className="mx-4 md:mx-8 flex items-center space-x-2 md:space-x-3 bg-white px-4 md:px-6 py-2 md:py-3 rounded-full border-2 border-gray-200 shadow-sm">
                          <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                          <div className="w-2 h-2 bg-primary-400 rounded-full"></div>
                          <div className="w-2 h-2 bg-primary-300 rounded-full"></div>
                          <span className="text-xs md:text-sm font-semibold text-gray-600 mx-1 md:mx-2">Featured App #{index + 1}</span>
                          <div className="w-2 h-2 bg-primary-300 rounded-full"></div>
                          <div className="w-2 h-2 bg-primary-400 rounded-full"></div>
                          <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                        </div>
                        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
                      </div>
                    </div>
                  )}
                  
                  {/* Independent Article */}
                  <div className="bg-white border border-gray-200 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                    {/* Article Header */}
                    <header className="bg-gradient-to-r from-gray-50 to-white border-b border-gray-200 px-4 md:px-12 py-6 md:py-10">
                      {/* Article Meta */}
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 md:mb-8 space-y-4 sm:space-y-0">
                        <div className="flex flex-wrap items-center gap-2 md:gap-6 text-sm text-gray-500">
                          <span className="bg-primary-100 text-primary-700 px-3 md:px-4 py-1 md:py-2 rounded-full font-semibold uppercase tracking-wide text-xs">
                            {app.category}
                          </span>
                          <span className="hidden sm:inline">•</span>
                          <span className="text-xs md:text-sm">{new Date().toLocaleDateString('en-US', { 
                            weekday: 'short',
                            month: 'short', 
                            day: 'numeric'
                          })}</span>
                          <span className="hidden sm:inline">•</span>
                          <span className="text-xs md:text-sm">By Editorial Team</span>
                        </div>
                        <div className="flex items-center space-x-2 bg-yellow-50 border border-yellow-200 px-3 md:px-4 py-2 rounded-full self-start sm:self-auto">
                          <Award className="w-4 h-4 text-yellow-600" />
                          <span className="text-xs md:text-sm font-semibold text-yellow-800">Editor's Choice</span>
                        </div>
                      </div>

                      {/* Main Article Title */}
                      <div className="flex flex-col sm:flex-row sm:items-start space-y-4 sm:space-y-0 sm:space-x-6 md:space-x-8 mb-6 md:mb-8">
                        <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 bg-gray-100 rounded-3xl flex items-center justify-center overflow-hidden shadow-xl flex-shrink-0 mx-auto sm:mx-0">
                          {app.icon ? (
                            <Image 
                              src={app.icon} 
                              alt={app.name}
                              width={128}
                              height={128}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-primary-100 rounded-2xl flex items-center justify-center">
                              <span className="text-primary-600 font-bold text-2xl sm:text-3xl">
                                {app.name.charAt(0)}
                              </span>
                            </div>
                          )}
                        </div>
                        <div className="flex-1 text-center sm:text-left">
                          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-3 md:mb-4 leading-tight">
                            {app.name}
                          </h2>
                          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 md:gap-8 text-lg md:text-xl text-gray-600 mb-4 md:mb-6">
                            <span className="font-medium">by {app.developer}</span>
                            <span className="hidden sm:inline">•</span>
                            <span className="font-bold text-gray-900 text-xl md:text-2xl">
                              {app.isFree ? 'Free' : `$${app.price.toFixed(2)}`}
                            </span>
                          </div>
                          
                          {/* Key Stats */}
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 bg-white rounded-2xl p-4 md:p-6 border border-gray-200 shadow-sm">
                            <div className="text-center">
                              <div className="flex items-center justify-center space-x-1 md:space-x-2 mb-1 md:mb-2">
                                <Star className="w-4 h-4 md:w-5 md:h-5 text-yellow-500 fill-current" />
                                <span className="text-lg md:text-2xl font-bold text-gray-900">
                                  {(app.averageRating || app.rating).toFixed(1)}
                                </span>
                              </div>
                              <div className="text-xs md:text-sm text-gray-600">
                                {app.ratingCount?.toLocaleString() || app.reviewCount.toLocaleString()} reviews
                              </div>
                            </div>
                            <div className="text-center">
                              <div className="flex items-center justify-center space-x-1 md:space-x-2 mb-1 md:mb-2">
                                <Download className="w-4 h-4 md:w-5 md:h-5 text-gray-400" />
                                <span className="text-lg md:text-2xl font-bold text-gray-900">
                                  {app.downloadCount?.toLocaleString() || '1M+'}
                                </span>
                              </div>
                              <div className="text-xs md:text-sm text-gray-600">downloads</div>
                            </div>
                            <div className="text-center">
                              <div className="flex items-center justify-center space-x-1 md:space-x-2 mb-1 md:mb-2">
                                <Calendar className="w-4 h-4 md:w-5 md:h-5 text-gray-400" />
                                <span className="text-lg md:text-2xl font-bold text-gray-900">
                                  {app.version}
                                </span>
                              </div>
                              <div className="text-xs md:text-sm text-gray-600">version</div>
                            </div>
                            <div className="text-center">
                              <div className="flex items-center justify-center space-x-1 md:space-x-2 mb-1 md:mb-2">
                                <span className="text-lg md:text-2xl font-bold text-gray-900">
                                  {app.size}
                                </span>
                              </div>
                              <div className="text-xs md:text-sm text-gray-600">app size</div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Tags */}
                      <div className="flex flex-wrap items-center gap-2 md:gap-3">
                        {app.tags.slice(0, 8).map((tag, tagIndex) => (
                          <span key={tagIndex} className="px-3 md:px-4 py-1 md:py-2 bg-gray-100 text-gray-700 rounded-full text-xs md:text-sm font-medium hover:bg-gray-200 transition-colors">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </header>

                    {/* Article Content */}
                    <div className="px-4 md:px-12 py-6 md:py-10">
                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
                        {/* Main Content */}
                        <div className="lg:col-span-2">
                          {/* Article Body */}
                          <div className="prose prose-xl max-w-none mb-8 md:mb-12">
                            <div className="text-lg md:text-2xl text-gray-700 leading-relaxed mb-6 md:mb-8 font-medium">
                              <ExpandableText 
                                text={app.description}
                                maxLength={300}
                                className="text-gray-700 leading-relaxed"
                              />
                            </div>
                            
                            {/* Editorial Analysis */}
                            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-blue-500 pl-4 md:pl-8 py-4 md:py-6 my-6 md:my-10 rounded-r-xl">
                              <h4 className="text-lg md:text-xl font-bold text-blue-900 mb-3 md:mb-4">Editorial Analysis</h4>
                              <ExpandableText 
                                text={app.longDescription}
                                maxLength={600}
                                className="text-blue-800 leading-relaxed text-base md:text-lg"
                              />
                            </div>
                          </div>

                          {/* Key Features */}
                          {app.features && app.features.length > 0 && (
                            <div className="mb-8 md:mb-12">
                              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 md:mb-8 border-b-2 border-gray-200 pb-2 md:pb-3">
                                Key Features
                              </h3>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                                {app.features.slice(0, 10).map((feature, featureIndex) => (
                                  <div key={featureIndex} className="flex items-start space-x-3 md:space-x-4 p-3 md:p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                                    <div className="w-2 h-2 md:w-3 md:h-3 bg-primary-500 rounded-full flex-shrink-0 mt-1 md:mt-1"></div>
                                    <span className="text-gray-700 text-sm md:text-base font-medium leading-relaxed">{feature}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Screenshots Gallery */}
                          {app.screenshots && app.screenshots.length > 0 && (
                            <div className="mb-8 md:mb-12">
                              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 md:mb-8 border-b-2 border-gray-200 pb-2 md:pb-3">
                                App Screenshots
                              </h3>
                              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                                {app.screenshots.slice(0, 4).map((screenshot, screenshotIndex) => (
                                  <div key={screenshotIndex} className="aspect-[9/16] bg-gray-100 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
                                    <Image 
                                      src={screenshot} 
                                      alt={`${app.name} screenshot ${screenshotIndex + 1}`}
                                      width={200}
                                      height={355}
                                      className="w-full h-full object-cover"
                                    />
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Editorial Verdict */}
                          <div className="bg-gradient-to-r from-green-50 to-blue-50 border-2 border-green-200 rounded-2xl p-6 md:p-8 mb-6 md:mb-8">
                            <div className="flex flex-col sm:flex-row sm:items-start space-y-4 sm:space-y-0 sm:space-x-6">
                              <div className="w-12 h-12 md:w-16 md:h-16 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mx-auto sm:mx-0">
                                <Award className="w-6 h-6 md:w-8 md:h-8 text-green-600" />
                              </div>
                              <div className="text-center sm:text-left">
                                <h4 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 md:mb-4">Editorial Verdict</h4>
                                <p className="text-gray-700 leading-relaxed text-base md:text-lg">
                                  {app.name} stands out as an exceptional example of mobile app design and functionality. 
                                  With its impressive user ratings and innovative features, it represents the gold standard 
                                  for apps in the {app.category} category.
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Sidebar */}
                        <div className="lg:col-span-1">
                          <div className="sticky top-8 space-y-6">
                            {/* App Quick Facts */}
                            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                              <h3 className="text-lg font-bold text-gray-900 mb-4 border-b border-gray-100 pb-2">
                                Quick Facts
                              </h3>
                              <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                  <span className="text-sm text-gray-600">Version</span>
                                  <span className="font-semibold text-gray-900">{app.version}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                  <span className="text-sm text-gray-600">Size</span>
                                  <span className="font-semibold text-gray-900">{app.size}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                  <span className="text-sm text-gray-600">Age Rating</span>
                                  <span className="font-semibold text-gray-900">{app.ageRating}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                  <span className="text-sm text-gray-600">Last Updated</span>
                                  <span className="font-semibold text-gray-900">{app.lastUpdated}</span>
                                </div>
                              </div>
                            </div>

                            {/* Rating Breakdown */}
                            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                              <h3 className="text-lg font-bold text-gray-900 mb-4 border-b border-gray-100 pb-2">
                                User Ratings
                              </h3>
                              <div className="text-center mb-4">
                                <div className="text-3xl font-bold text-gray-900 mb-1">
                                  {(app.averageRating || app.rating).toFixed(1)}
                                </div>
                                <div className="flex items-center justify-center space-x-1 mb-2">
                                  {[1, 2, 3, 4, 5].map((star) => (
                                    <Star 
                                      key={star} 
                                      className={`w-4 h-4 ${
                                        star <= (app.averageRating || app.rating) 
                                          ? 'text-yellow-500 fill-current' 
                                          : 'text-gray-300'
                                      }`} 
                                    />
                                  ))}
                                </div>
                                <div className="text-sm text-gray-600">
                                  {app.ratingCount?.toLocaleString() || app.reviewCount.toLocaleString()} reviews
                                </div>
                              </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="bg-gradient-to-br from-primary-500 to-purple-600 rounded-xl p-6 text-white">
                              <h3 className="text-lg font-bold mb-4">Get This App</h3>
                              <div className="space-y-3">
                                <Link 
                                  href={`/app/${app.id}`}
                                  className="w-full bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2"
                                >
                                  <span>View Full Details</span>
                                  <ArrowRight className="w-4 h-4" />
                                </Link>
                                <button className="w-full bg-white/20 hover:bg-white/30 text-white font-semibold py-3 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2">
                                  <span>Download Now</span>
                                  <ExternalLink className="w-4 h-4" />
                                </button>
                              </div>
                              <div className="mt-4 text-center">
                                <div className="text-2xl font-bold">
                                  {app.isFree ? 'Free' : `$${app.price.toFixed(2)}`}
                                </div>
                                <div className="text-sm text-primary-100">
                                  {app.isFree ? 'No in-app purchases' : 'One-time purchase'}
                                </div>
                              </div>
                            </div>

                            {/* Related Apps */}
                            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                              <h3 className="text-lg font-bold text-gray-900 mb-4 border-b border-gray-100 pb-2">
                                More in {app.category}
                              </h3>
                              <div className="space-y-3">
                                <Link href={`/categories/${app.category.toLowerCase()}`} className="block text-sm text-primary-600 hover:text-primary-700 font-medium">
                                  Browse {app.category} Apps
                                </Link>
                                <Link href="/top-charts" className="block text-sm text-gray-600 hover:text-primary-600">
                                  Top Charts
                                </Link>
                                <Link href="/new-releases" className="block text-sm text-gray-600 hover:text-primary-600">
                                  New Releases
                                </Link>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Article Footer */}
                    <footer className="bg-gray-50 border-t border-gray-200 px-4 md:px-12 py-6 md:py-8">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
                        <div className="flex flex-col sm:flex-row sm:items-center space-y-3 sm:space-y-0 sm:space-x-6">
                          <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-2">
                            <span className="text-sm text-gray-600">Share this review:</span>
                            <div className="flex space-x-2">
                              <button className="px-3 py-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors">
                                <span className="text-sm font-medium">Twitter</span>
                              </button>
                              <button className="px-3 py-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors">
                                <span className="text-sm font-medium">Facebook</span>
                              </button>
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
                          <Link 
                            href={`/app/${app.id}`}
                            className="btn-primary flex items-center justify-center space-x-2"
                          >
                            <span>View Full Details</span>
                            <ArrowRight className="w-4 h-4" />
                          </Link>
                          <button className="btn-secondary flex items-center justify-center space-x-2">
                            <span>Download</span>
                            <ExternalLink className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </footer>
                  </div>
                </article>
              ))}
            </div>

            {/* Editorial Insight */}
            <article className="mt-16 md:mt-20 pt-12 md:pt-16 border-t-2 border-gray-200">
              <div className="bg-gradient-to-r from-gray-50 to-white border-l-4 border-primary-500 pl-4 md:pl-8 pr-4 md:pr-8 py-6 md:py-8 rounded-r-lg">
                <div className="flex flex-col sm:flex-row sm:items-start space-y-4 sm:space-y-0 sm:space-x-4 mb-6">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2 leading-tight">
                      {editorialSections[1]?.title}
                    </h2>
                    <div className="flex flex-wrap items-center gap-2 md:gap-4 text-sm text-gray-500">
                      <span>Editorial Analysis</span>
                      <span>•</span>
                      <span>{new Date().toLocaleDateString('en-US', { 
                        month: 'short', 
                        day: 'numeric' 
                      })}</span>
                    </div>
                  </div>
                </div>
                
                <div className="prose prose-lg max-w-none">
                  <p className="text-lg text-gray-700 leading-relaxed font-medium">
                    {editorialSections[1]?.content}
                  </p>
                </div>
              </div>
            </article>
          </div>

          {/* Main Sidebar */}
          <div className="lg:col-span-1 mt-8 lg:mt-0">
            <div className="lg:sticky lg:top-8 space-y-6 md:space-y-8">
              {/* Newsletter Signup */}
              <div className="bg-gradient-to-br from-primary-500 to-purple-600 rounded-xl p-6 text-white shadow-lg">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-white" />
                  </div>
                  <h3 className="text-lg font-bold">Stay Updated</h3>
                </div>
                <p className="text-primary-100 text-sm mb-4 leading-relaxed">
                  Get notified when we feature new apps and discover the latest innovations in mobile technology.
                </p>
                <div className="space-y-3">
                  <input 
                    type="email" 
                    placeholder="Enter your email"
                    className="w-full px-4 py-3 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/20 text-sm"
                  />
                  <button className="w-full px-4 py-3 bg-white text-primary-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors text-sm">
                    Subscribe to Updates
                  </button>
                </div>
                <div className="mt-4 text-xs text-primary-200">
                  Join 10,000+ app enthusiasts
                </div>
              </div>

              {/* Editorial Team */}
              <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                <h3 className="text-lg font-bold text-gray-900 mb-4 border-b border-gray-100 pb-2">
                  Editorial Team
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                      <User className="w-5 h-5 text-primary-600" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900 text-sm">Sarah Chen</div>
                      <div className="text-xs text-gray-600">Senior Editor</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                      <Award className="w-5 h-5 text-purple-600" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900 text-sm">Mike Rodriguez</div>
                      <div className="text-xs text-gray-600">Mobile Tech Specialist</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                <h3 className="text-lg font-bold text-gray-900 mb-4 border-b border-gray-100 pb-2">
                  Featured Stats
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Total Featured</span>
                    <span className="font-bold text-gray-900 text-lg">{featuredApps.length}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Free Apps</span>
                    <span className="font-bold text-gray-900 text-lg">
                      {featuredApps.filter(app => app.isFree).length}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Avg Rating</span>
                    <span className="font-bold text-gray-900 text-lg">
                      {(featuredApps.reduce((acc, app) => acc + (app.averageRating || app.rating), 0) / featuredApps.length).toFixed(1)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Categories</span>
                    <span className="font-bold text-gray-900 text-lg">
                      {new Set(featuredApps.map(app => app.category)).size}
                    </span>
                  </div>
                </div>
              </div>

              {/* Navigation */}
              <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                <h3 className="text-lg font-bold text-gray-900 mb-4 border-b border-gray-100 pb-2">
                  Explore More
                </h3>
                <div className="space-y-3">
                  <Link href="/categories" className="block text-sm text-primary-600 hover:text-primary-700 font-medium transition-colors">
                    Browse All Categories
                  </Link>
                  <Link href="/top-charts" className="block text-sm text-gray-600 hover:text-primary-600 transition-colors">
                    Top Charts
                  </Link>
                  <Link href="/new-releases" className="block text-sm text-gray-600 hover:text-primary-600 transition-colors">
                    New Releases
                  </Link>
                  <Link href="/search" className="block text-sm text-gray-600 hover:text-primary-600 transition-colors">
                    Search Apps
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}