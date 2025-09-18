import { getApps } from '@/lib/api'
import { Star, Download, Award, Sparkles, Calendar, User, ArrowRight, ExternalLink, Clock, Tag, BookOpen, PenTool, TrendingUp, Eye, ChevronRight, Share2, Bookmark, Play, MessageCircle, Heart, DollarSign, Users } from 'lucide-react'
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
        <div className="w-full px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="max-w-6xl mx-auto">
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
        <div className="w-full px-4 sm:px-6 lg:px-8">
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
            <nav className="hidden md:flex items-center space-x-1">
              <Link href="#featured" className="px-4 py-2 text-gray-700 hover:text-black hover:bg-gray-100 rounded-lg font-medium transition-colors">
                Featured
              </Link>
              <Link href="#reviews" className="px-4 py-2 text-gray-700 hover:text-black hover:bg-gray-100 rounded-lg font-medium transition-colors">
                Reviews
              </Link>
              <Link href="#analysis" className="px-4 py-2 text-gray-700 hover:text-black hover:bg-gray-100 rounded-lg font-medium transition-colors">
                Analysis
              </Link>
              <Link href="#news" className="px-4 py-2 text-gray-700 hover:text-black hover:bg-gray-100 rounded-lg font-medium transition-colors">
                News
              </Link>
              <Link href="#quick" className="px-4 py-2 text-gray-700 hover:text-black hover:bg-gray-100 rounded-lg font-medium transition-colors">
                Quick Posts
              </Link>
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
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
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
                        {editorialArticles[0].app?.images && editorialArticles[0].app.images[0] && editorialArticles[0].app.images[0].trim() ? (
                          <Image 
                            src={editorialArticles[0].app.images && editorialArticles[0].app.images[0] && editorialArticles[0].app.images[0].trim() ? editorialArticles[0].app.images[0] : '/placeholder-icon.png'} 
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
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-16 bg-gray-50">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="mb-12">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-1 h-8 bg-purple-500"></div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">App Reviews</h2>
              </div>
              <p className="text-lg text-gray-600">In-depth reviews of the latest and greatest apps</p>
            </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredApps.slice(0, 4).map((app, index) => (
              <article key={app.id} className="bg-white rounded-xl p-6 hover:shadow-lg transition-shadow group">
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center overflow-hidden flex-shrink-0">
                    {app.images && app.images[0] && app.images[0].trim() ? (
                      <Image 
                        src={app.images[0]} 
                        alt={app.name}
                        width={64}
                        height={64}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                        <span className="text-primary-600 font-bold text-lg">
                          {app.name.charAt(0)}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded-full text-xs font-semibold">
                        Review
                      </span>
                      <div className="flex items-center space-x-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star 
                            key={star} 
                            className={`w-3 h-3 ${
                              star <= (app.averageRating || app.rating) 
                                ? 'text-yellow-500 fill-current' 
                                : 'text-gray-300'
                            }`} 
                          />
                        ))}
                      </div>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-gray-700 transition-colors">
                      {app.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-3">
                      {app.description.substring(0, 100)}...
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">by {app.developer}</span>
                      <Link 
                        href={`/app/${app.id}`}
                        className="text-purple-600 hover:text-purple-700 font-semibold text-sm flex items-center space-x-1"
                      >
                        <span>Read Review</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
          </div>
        </div>
      </section>

      {/* Analysis Section */}
      <section id="analysis" className="py-20 bg-gradient-to-br from-blue-50 via-white to-indigo-50">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="mb-16 text-center">
              <div className="inline-flex items-center space-x-3 mb-6">
                <div className="w-2 h-12 bg-gradient-to-b from-blue-500 to-indigo-600 rounded-full"></div>
                <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  Market Analysis
                </h2>
              </div>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Deep insights into app market trends and user behavior patterns that shape the future of mobile technology
              </p>
            </div>

            {/* Social Proof & Engagement Validators */}
            <div className="mb-12">
              <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                  <div className="flex items-center space-x-6">
                    <div className="flex items-center space-x-2">
                      <div className="flex -space-x-2">
                        <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold">
                          A
                        </div>
                        <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-blue-600 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold">
                          S
                        </div>
                        <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold">
                          M
                        </div>
                      </div>
                      <div className="text-sm text-gray-600">
                        <span className="font-semibold text-gray-900">2,847 industry experts</span> follow our analysis
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-6 text-sm">
                    <div className="flex items-center space-x-2 text-gray-600">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      <span className="font-medium">Trending in Tech</span>
                    </div>
                    <div className="flex items-center space-x-1 text-gray-600">
                      <TrendingUp className="w-4 h-4 text-green-500" />
                      <span className="font-medium">+127% engagement</span>
                    </div>
                    <div className="flex items-center space-x-1 text-gray-600">
                      <Star className="w-4 h-4 text-yellow-500" />
                      <span className="font-medium">4.9/5 rating</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <article className="bg-white rounded-3xl p-10 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300 group relative overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full -translate-y-32 translate-x-32 opacity-50"></div>
                
                <div className="relative z-10">
                  <div className="flex flex-wrap items-center gap-3 mb-6">
                    <span className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                      Market Analysis
                    </span>
                    <div className="flex items-center space-x-1 text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                      <Clock className="w-4 h-4" />
                      <span className="text-sm font-medium">8 min read</span>
                    </div>
                    <div className="flex items-center space-x-1 text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm font-medium">Dec 15, 2024</span>
                    </div>
                    <div className="flex items-center space-x-1 text-green-600 bg-green-50 px-3 py-1 rounded-full">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      <span className="text-sm font-medium">Live Analysis</span>
                    </div>
                    <div className="flex items-center space-x-1 text-orange-600 bg-orange-50 px-3 py-1 rounded-full">
                      <Award className="w-4 h-4" />
                      <span className="text-sm font-medium">Editor's Choice</span>
                    </div>
                  </div>

                  <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight group-hover:text-blue-600 transition-colors">
                    Mobile App Market Trends: What's Driving Growth in 2024
                  </h3>

                  <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                    An in-depth analysis of the factors driving mobile app market growth, including AI integration, 
                    subscription models, and emerging technologies that are reshaping user expectations and developer strategies.
                  </p>

                  {/* Social Proof & Urgency Indicators */}
                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 mb-8 border border-blue-100">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-2">
                          <div className="flex -space-x-1">
                            <div className="w-6 h-6 bg-blue-500 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold">
                              J
                            </div>
                            <div className="w-6 h-6 bg-green-500 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold">
                              M
                            </div>
                            <div className="w-6 h-6 bg-purple-500 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold">
                              S
                            </div>
                          </div>
                          <span className="text-sm text-gray-600">
                            <span className="font-semibold text-gray-900">847 readers</span> found this valuable
                          </span>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-4 text-sm">
                        <div className="flex items-center space-x-1 text-red-600">
                          <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                          <span className="font-medium">Hot Topic</span>
                        </div>
                        <div className="flex items-center space-x-1 text-gray-600">
                          <Eye className="w-4 h-4" />
                          <span className="font-medium">15.2k views today</span>
                        </div>
                        <div className="flex items-center space-x-1 text-gray-600">
                          <MessageCircle className="w-4 h-4" />
                          <span className="font-medium">42 active discussions</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Key Insights */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100 relative overflow-hidden">
                      <div className="absolute top-2 right-2">
                        <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded-full font-semibold">BREAKING</span>
                      </div>
                      <h4 className="font-semibold text-gray-900 mb-3 flex items-center space-x-2">
                        <Sparkles className="w-5 h-5 text-blue-600" />
                        <span>AI Integration</span>
                      </h4>
                      <p className="text-sm text-gray-600 mb-3">67% of top apps now feature AI-powered features, driving 40% higher user engagement.</p>
                      <div className="flex items-center space-x-2 text-xs text-gray-500">
                        <div className="flex items-center space-x-1">
                          <TrendingUp className="w-3 h-3 text-green-500" />
                          <span>+340% interest</span>
                        </div>
                        <span>•</span>
                        <span>2.1k shares</span>
                      </div>
                    </div>
                    <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-100 relative overflow-hidden">
                      <div className="absolute top-2 right-2">
                        <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full font-semibold">TRENDING</span>
                      </div>
                      <h4 className="font-semibold text-gray-900 mb-3 flex items-center space-x-2">
                        <TrendingUp className="w-5 h-5 text-green-600" />
                        <span>Subscription Growth</span>
                      </h4>
                      <p className="text-sm text-gray-600 mb-3">Subscription-based apps show 3x higher revenue retention compared to one-time purchases.</p>
                      <div className="flex items-center space-x-2 text-xs text-gray-500">
                        <div className="flex items-center space-x-1">
                          <DollarSign className="w-3 h-3 text-green-500" />
                          <span>+180% growth</span>
                        </div>
                        <span>•</span>
                        <span>1.8k shares</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pt-6 border-t border-gray-100">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <div className="flex items-center space-x-2 bg-gray-50 px-3 py-2 rounded-lg">
                          <Eye className="w-4 h-4" />
                          <span className="font-medium">15.2k views</span>
                        </div>
                        <div className="flex items-center space-x-2 bg-gray-50 px-3 py-2 rounded-lg">
                          <MessageCircle className="w-4 h-4" />
                          <span className="font-medium">42 comments</span>
                        </div>
                        <div className="flex items-center space-x-2 bg-gray-50 px-3 py-2 rounded-lg">
                          <Heart className="w-4 h-4" />
                          <span className="font-medium">128 likes</span>
                        </div>
                      </div>
                      
                      {/* Expert Endorsements */}
                      <div className="flex items-center space-x-2">
                        <div className="flex -space-x-1">
                          <div className="w-6 h-6 bg-blue-500 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold">
                            T
                          </div>
                          <div className="w-6 h-6 bg-green-500 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold">
                            L
                          </div>
                          <div className="w-6 h-6 bg-purple-500 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold">
                            R
                          </div>
                        </div>
                        <span className="text-xs text-gray-500">
                          <span className="font-semibold text-gray-700">3 industry leaders</span> recommend this
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                      <div className="flex items-center space-x-2 text-xs text-gray-500">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        <span className="font-medium">Updated 2 hours ago</span>
                      </div>
                      <Link 
                        href="#"
                        className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-xl font-semibold flex items-center space-x-2 hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                      >
                        <span>Read Full Analysis</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* News Section */}
      <section id="news" className="py-20 bg-gradient-to-br from-green-50 via-white to-emerald-50">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="mb-16 text-center">
              <div className="inline-flex items-center space-x-3 mb-6">
                <div className="w-2 h-12 bg-gradient-to-b from-green-500 to-emerald-600 rounded-full"></div>
                <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                  Latest News
                </h2>
              </div>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Breaking news and updates from the app world that matter to developers and users
              </p>
            </div>

            <div className="space-y-6">
              {[
                {
                  title: 'Apple Announces New App Store Guidelines for AI Apps',
                  time: '2 hours ago',
                  category: 'Breaking',
                  excerpt: 'New policies focus on AI transparency and user privacy protection in mobile applications.',
                  icon: '🍎',
                  color: 'red'
                },
                {
                  title: 'Google Play Store Updates Developer Policies',
                  time: '5 hours ago',
                  category: 'Policy',
                  excerpt: 'Updated guidelines emphasize app quality, security standards, and user experience improvements.',
                  icon: '📱',
                  color: 'blue'
                },
                {
                  title: 'Major Security Update Required for Popular Apps',
                  time: '8 hours ago',
                  category: 'Security',
                  excerpt: 'Critical security patches released for apps with over 100M downloads to address vulnerabilities.',
                  icon: '🔒',
                  color: 'orange'
                }
              ].map((news, index) => (
                <article key={index} className="bg-white rounded-2xl p-8 hover:shadow-xl transition-all duration-300 group border border-gray-100 relative overflow-hidden">
                  {/* Background accent */}
                  <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-${news.color}-500 to-${news.color}-600`}></div>
                  
                  <div className="flex items-start space-x-6">
                    <div className="flex-shrink-0">
                      <div className={`w-16 h-16 bg-${news.color}-100 rounded-2xl flex items-center justify-center text-2xl`}>
                        {news.icon}
                      </div>
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center space-x-4 mb-3">
                        <span className={`bg-${news.color}-100 text-${news.color}-700 px-4 py-2 rounded-full text-sm font-semibold shadow-sm`}>
                          {news.category}
                        </span>
                        <div className="flex items-center space-x-1 text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                          <Clock className="w-4 h-4" />
                          <span className="text-sm font-medium">{news.time}</span>
                        </div>
                      </div>
                      
                      <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 group-hover:text-gray-700 transition-colors leading-tight">
                        {news.title}
                      </h3>
                      
                      <p className="text-gray-600 mb-4 leading-relaxed">
                        {news.excerpt}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <div className="flex items-center space-x-2">
                            <Eye className="w-4 h-4" />
                            <span>2.1k views</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <MessageCircle className="w-4 h-4" />
                            <span>8 comments</span>
                          </div>
                        </div>
                        
                        <Link 
                          href="#"
                          className={`text-${news.color}-600 hover:text-${news.color}-700 font-semibold flex items-center space-x-2 group-hover:translate-x-1 transition-all duration-200`}
                        >
                          <span>Read More</span>
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                    
                    <div className="flex-shrink-0">
                      <ChevronRight className="w-6 h-6 text-gray-300 group-hover:text-gray-400 transition-colors" />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quick Posts Stream */}
      <section id="quick" className="py-20 bg-gradient-to-br from-purple-50 via-white to-pink-50">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="mb-16 text-center">
              <div className="inline-flex items-center space-x-3 mb-6">
                <div className="w-2 h-12 bg-gradient-to-b from-purple-500 to-pink-600 rounded-full"></div>
                <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Quick Updates
                </h2>
              </div>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Latest news and updates from the app world delivered in bite-sized format
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {quickPosts.map((post, index) => {
                const isFirst = index === 0;
                const isSecond = index === 1;
                const isThird = index === 2;
                
                return (
                  <article key={post.id} className="bg-white rounded-2xl p-6 hover:shadow-xl transition-all duration-300 group border border-gray-100 relative overflow-hidden">
                    {/* Background pattern */}
                    <div className={`absolute top-0 right-0 w-20 h-20 rounded-full -translate-y-10 translate-x-10 opacity-30 ${
                      isFirst ? 'bg-gradient-to-br from-blue-100 to-blue-100' :
                      isSecond ? 'bg-gradient-to-br from-green-100 to-emerald-100' :
                      'bg-gradient-to-br from-purple-100 to-purple-100'
                    }`}></div>
                    
                    <div className="relative z-10">
                      <div className="flex items-center space-x-3 mb-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl ${
                          isFirst ? 'bg-blue-100' :
                          isSecond ? 'bg-green-100' :
                          'bg-purple-100'
                        }`}>
                          {isFirst ? '⚡' : isSecond ? '📊' : '🎯'}
                        </div>
                        <div className="flex-1">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            isFirst ? 'bg-blue-100 text-blue-700' :
                            isSecond ? 'bg-green-100 text-green-700' :
                            'bg-purple-100 text-purple-700'
                          }`}>
                            {post.category}
                          </span>
                        </div>
                      </div>
                      
                      <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-gray-700 transition-colors leading-tight">
                        {post.title}
                      </h3>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-1 text-gray-500">
                          <Clock className="w-4 h-4" />
                          <span className="text-sm font-medium">{post.time}</span>
                        </div>
                        
                        <Link 
                          href="#"
                          className={`font-semibold flex items-center space-x-1 group-hover:translate-x-1 transition-all duration-200 ${
                            isFirst ? 'text-blue-600 hover:text-blue-700' :
                            isSecond ? 'text-green-600 hover:text-green-700' :
                            'text-purple-600 hover:text-purple-700'
                          }`}
                        >
                          <span className="text-sm">Read</span>
                          <ArrowRight className="w-3 h-3" />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Article Stream */}
      <section id="articles" className="py-16 bg-white">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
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
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-black text-white">
        <div className="w-full px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-6xl mx-auto">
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
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-20 bg-gray-50">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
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
        </div>
      </section>
    </div>
  )
}