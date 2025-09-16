import { getApps } from '@/lib/api'
import { Star, Download, Award, Sparkles, Calendar, User, ArrowRight, ExternalLink, Clock, Tag, BookOpen, PenTool, TrendingUp, Eye, ChevronRight, Share2, Bookmark, Play, MessageCircle, Heart } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export default async function EditorialHomePage() {
  // Fetch editorial content data
  const [featuredApps, topCharts, newReleases] = await Promise.all([
    getApps({ type: 'featured' }),
    getApps({ type: 'top-charts' }),
    getApps({ type: 'new-releases' })
  ])

  // Enhanced editorial content with story streams
  const editorialArticles = [
    {
      id: 'featured-app-of-week',
      title: 'Featured App of the Week',
      excerpt: 'Our editorial team takes a deep dive into this week\'s standout application, exploring what makes it exceptional in today\'s competitive app landscape.',
      category: 'Featured Review',
      readTime: '5 min read',
      publishDate: new Date().toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric',
        year: 'numeric'
      }),
      featured: true,
      app: featuredApps[0],
      image: '/api/placeholder/800/400',
      views: '12.4k',
      comments: 23,
      likes: 156
    },
    {
      id: 'trending-apps-analysis',
      title: 'Trending Apps: What\'s Driving the Charts',
      excerpt: 'An in-depth analysis of the apps currently dominating the charts and the trends shaping user preferences in mobile applications.',
      category: 'Market Analysis',
      readTime: '7 min read',
      publishDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric',
        year: 'numeric'
      }),
      featured: false,
      apps: topCharts.slice(0, 3),
      image: '/api/placeholder/600/300',
      views: '8.7k',
      comments: 15,
      likes: 89
    },
    {
      id: 'new-releases-spotlight',
      title: 'New Releases Spotlight',
      excerpt: 'Fresh apps that caught our attention this week, from innovative startups to major updates from established developers.',
      category: 'New Releases',
      readTime: '4 min read',
      publishDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric',
        year: 'numeric'
      }),
      featured: false,
      apps: newReleases.slice(0, 4),
      image: '/api/placeholder/600/300',
      views: '6.2k',
      comments: 8,
      likes: 67
    }
  ]

  // Quick posts for minor updates
  const quickPosts = [
    {
      id: 'app-update-1',
      title: 'Major Update: Productivity App Gets AI Features',
      time: '2 hours ago',
      category: 'Quick Update'
    },
    {
      id: 'app-update-2', 
      title: 'New Dream Bees Apps Policy Changes Announced',
      time: '4 hours ago',
      category: 'News'
    },
    {
      id: 'app-update-3',
      title: 'Weekly Download Stats: Gaming Apps Lead',
      time: '6 hours ago',
      category: 'Stats'
    }
  ]

  return (
    <div className="min-h-screen bg-white">

      {/* Hero Section with Story Stream */}
      <section className="bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="max-w-4xl">
            <div className="mb-8">
              <div className="inline-flex items-center space-x-2 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-semibold mb-6">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                <span>LIVE</span>
              </div>
              
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold leading-none tracking-tight mb-6">
               DreamBees Apps
                <span className="block text-gray-400">Editorial</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-gray-300 leading-relaxed max-w-3xl">
                Expert reviews, market analysis, and deep dives into the apps that matter. 
                Your trusted source for mobile app insights.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                href="#featured"
                className="inline-flex items-center justify-center space-x-2 bg-white text-black hover:bg-gray-100 font-semibold py-4 px-8 rounded-lg transition-colors"
              >
                <BookOpen className="w-5 h-5" />
                <span>Read Latest</span>
              </Link>
              <Link 
                href="#articles"
                className="inline-flex items-center justify-center space-x-2 border-2 border-white text-white hover:bg-white hover:text-black font-semibold py-4 px-8 rounded-lg transition-colors"
              >
                <Eye className="w-5 h-5" />
                <span>Browse All</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Navigation */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
                <PenTool className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Dream Bees Apps Editorial</h1>
                <p className="text-xs text-gray-500 uppercase tracking-wide">Tech Reviews & Analysis</p>
              </div>
            </div>
            <nav className="hidden md:flex items-center space-x-8">
              <Link href="#featured" className="text-gray-700 hover:text-black font-medium">Featured</Link>
              <Link href="#articles" className="text-gray-700 hover:text-black font-medium">Articles</Link>
              <Link href="#quick" className="text-gray-700 hover:text-black font-medium">Quick Posts</Link>
            </nav>
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-500">
                {new Date().toLocaleDateString('en-US', { 
                  weekday: 'short',
                  month: 'short', 
                  day: 'numeric' 
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story Stream - Featured Article */}
      <section id="featured" className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-1 h-8 bg-red-500"></div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Featured Story</h2>
            </div>
          </div>

          {editorialArticles[0] && (
            <article className="group">
              <div className="mb-8">
                <div className="flex items-center space-x-4 mb-6">
                  <span className="bg-red-100 text-red-700 px-4 py-2 rounded-full font-semibold text-sm uppercase tracking-wide">
                    {editorialArticles[0].category}
                  </span>
                  <div className="flex items-center space-x-1 text-gray-500">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm">{editorialArticles[0].readTime}</span>
                  </div>
                  <div className="flex items-center space-x-1 text-gray-500">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm">{editorialArticles[0].publishDate}</span>
                  </div>
                </div>

                <h3 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6 group-hover:text-gray-700 transition-colors">
                  {editorialArticles[0].title}
                </h3>

                <p className="text-xl text-gray-600 leading-relaxed mb-8">
                  {editorialArticles[0].excerpt}
                </p>

                {/* Article Image */}
                <div className="aspect-video bg-gray-100 rounded-2xl overflow-hidden mb-8">
                  <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-24 h-24 bg-white rounded-2xl flex items-center justify-center overflow-hidden shadow-lg mx-auto mb-4">
                        {editorialArticles[0].app?.icon ? (
                          <Image 
                            src={editorialArticles[0].app.icon} 
                            alt={editorialArticles[0].app.name}
                            width={96}
                            height={96}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-16 h-16 bg-primary-100 rounded-xl flex items-center justify-center">
                            <span className="text-primary-600 font-bold text-2xl">
                              {editorialArticles[0].app?.name?.charAt(0) || 'A'}
                            </span>
                          </div>
                        )}
                      </div>
                      <p className="text-gray-600 font-medium">{editorialArticles[0].app?.name || 'Featured App'}</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                      <User className="w-6 h-6 text-gray-600" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Editorial Team</div>
                      <div className="text-sm text-gray-600">Dream Bees Apps Curators</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-6">
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <div className="flex items-center space-x-1">
                        <Eye className="w-4 h-4" />
                        <span>{editorialArticles[0].views}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MessageCircle className="w-4 h-4" />
                        <span>{editorialArticles[0].comments}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Heart className="w-4 h-4" />
                        <span>{editorialArticles[0].likes}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <button className="p-3 text-gray-400 hover:text-gray-600 transition-colors">
                        <Bookmark className="w-5 h-5" />
                      </button>
                      <button className="p-3 text-gray-400 hover:text-gray-600 transition-colors">
                        <Share2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          )}
        </div>
      </section>

      {/* Quick Posts Stream */}
      <section id="quick" className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-1 h-8 bg-blue-500"></div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Quick Updates</h2>
            </div>
            <p className="text-lg text-gray-600">Latest news and updates from the app world</p>
          </div>

          <div className="space-y-4">
            {quickPosts.map((post) => (
              <article key={post.id} className="bg-white rounded-xl p-6 hover:shadow-md transition-shadow group">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold">
                        {post.category}
                      </span>
                      <span className="text-sm text-gray-500">{post.time}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-gray-700 transition-colors">
                      {post.title}
                    </h3>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-gray-600 transition-colors" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Article Stream */}
      <section id="articles" className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-1 h-8 bg-green-500"></div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Latest Articles</h2>
            </div>
            <p className="text-lg text-gray-600">In-depth analysis and reviews</p>
          </div>

          <div className="space-y-12">
            {editorialArticles.slice(1).map((article) => (
              <article key={article.id} className="group">
                <div className="flex flex-col md:flex-row gap-8">
                  <div className="md:w-1/3">
                    <div className="aspect-video bg-gray-100 rounded-xl overflow-hidden">
                      <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                        <div className="text-center">
                          <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center shadow-lg mx-auto mb-2">
                            <Tag className="w-8 h-8 text-gray-600" />
                          </div>
                          <p className="text-sm text-gray-600">{article.category}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="md:w-2/3">
                    <div className="flex items-center space-x-4 mb-4">
                      <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full font-semibold text-sm">
                        {article.category}
                      </span>
                      <div className="flex items-center space-x-1 text-gray-500">
                        <Clock className="w-4 h-4" />
                        <span className="text-sm">{article.readTime}</span>
                      </div>
                      <div className="flex items-center space-x-1 text-gray-500">
                        <Calendar className="w-4 h-4" />
                        <span className="text-sm">{article.publishDate}</span>
                      </div>
                    </div>

                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 leading-tight group-hover:text-gray-700 transition-colors">
                      {article.title}
                    </h3>

                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {article.excerpt}
                    </p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <div className="flex items-center space-x-1">
                            <Eye className="w-4 h-4" />
                            <span>{article.views}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <MessageCircle className="w-4 h-4" />
                            <span>{article.comments}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Heart className="w-4 h-4" />
                            <span>{article.likes}</span>
                          </div>
                        </div>
                      </div>
                      
                      <Link 
                        href="#"
                        className="text-black hover:text-gray-600 font-semibold flex items-center space-x-1 group-hover:translate-x-1 transition-transform"
                      >
                        <span>Read More</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-black text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Stay Updated
          </h2>
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
            Get our latest app reviews and editorial content delivered to your inbox.
          </p>
          
          <div className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-3">
              <input 
                type="email" 
                placeholder="Enter your email"
                className="flex-1 px-4 py-4 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/20"
              />
              <button className="px-6 py-4 bg-white text-black font-semibold rounded-lg hover:bg-gray-100 transition-colors">
                Subscribe
              </button>
            </div>
            <p className="text-sm text-gray-400 mt-4">
              Join 5,000+ app enthusiasts
            </p>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Explore</h2>
            <p className="text-xl text-gray-600">More content and features</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Link 
              href="/featured"
              className="bg-white rounded-2xl p-8 hover:shadow-lg transition-shadow group"
            >
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                  <Award className="w-6 h-6 text-red-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Featured App</h3>
              </div>
              <p className="text-gray-600 mb-6">
                Read our in-depth review of this week's featured application
              </p>
              <div className="flex items-center text-black font-semibold group-hover:text-gray-600">
                <span>Read Review</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </div>
            </Link>

            <Link 
              href="/top-charts"
              className="bg-white rounded-2xl p-8 hover:shadow-lg transition-shadow group"
            >
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Top Charts</h3>
              </div>
              <p className="text-gray-600 mb-6">
                See which apps are trending and dominating the charts
              </p>
              <div className="flex items-center text-black font-semibold group-hover:text-gray-600">
                <span>View Charts</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </div>
            </Link>

            <Link 
              href="/categories"
              className="bg-white rounded-2xl p-8 hover:shadow-lg transition-shadow group"
            >
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Tag className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Categories</h3>
              </div>
              <p className="text-gray-600 mb-6">
                Explore apps by category and find your next favorite
              </p>
              <div className="flex items-center text-black font-semibold group-hover:text-gray-600">
                <span>Browse Apps</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}