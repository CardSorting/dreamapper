'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useSession, signOut } from 'next-auth/react'
import { Search, Menu, X, Smartphone, Laptop, Tablet, User, LogOut, PenTool } from 'lucide-react'
import SearchBar from './SearchBar'
import NotificationBell from './NotificationBell'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const { data: session, status } = useSession()

  const categories = [
    { id: 'games', name: 'Games', icon: '🎮' },
    { id: 'productivity', name: 'Productivity', icon: '📊' },
    { id: 'photo-video', name: 'Photo & Video', icon: '📸' },
    { id: 'social', name: 'Social', icon: '👥' },
    { id: 'education', name: 'Education', icon: '📚' },
    { id: 'health', name: 'Health', icon: '💪' },
    { id: 'music', name: 'Music', icon: '🎵' },
    { id: 'news', name: 'News', icon: '📰' },
  ]

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">D</span>
            </div>
            <span className="text-xl font-bold text-gray-900">DreamBees Apps</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-primary-600 font-medium">
              Home
            </Link>
            <div className="relative group">
              <Link href="/categories" className="text-gray-700 hover:text-primary-600 font-medium flex items-center">
                Categories
                <svg className="ml-1 w-4 h-4 transition-transform group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </Link>
              
              {/* Mega Menu */}
              <div className="absolute top-full left-0 w-screen max-w-4xl bg-white border border-gray-200 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 mt-2">
                <div className="p-6">
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {categories.map((category) => (
                      <Link
                        key={category.name}
                        href={`/categories/${category.id}`}
                        className="group flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <div className="text-2xl group-hover:scale-110 transition-transform">
                          {category.icon}
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                            {category.name}
                          </h3>
                          <p className="text-sm text-gray-500">
                            Browse apps
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                  
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <Link 
                      href="/categories" 
                      className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium"
                    >
                      View All Categories
                      <svg className="ml-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <Link href="/editorial" className="text-gray-700 hover:text-primary-600 font-medium flex items-center space-x-1">
              <PenTool className="w-4 h-4" />
              <span>Editorial</span>
            </Link>
            <Link href="/top-charts" className="text-gray-700 hover:text-primary-600 font-medium">
              Top Charts
            </Link>
            <Link href="/analytics" className="text-gray-700 hover:text-primary-600 font-medium">
              Analytics
            </Link>
          </nav>

          {/* Search Bar */}
          <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
            <SearchBar 
              placeholder="Search apps..."
            />
          </div>

          {/* Right Side Actions */}
          <div className="hidden lg:flex items-center space-x-4">
            {session ? (
              <>
                <NotificationBell />
                <Link 
                  href="/profile" 
                  className="flex items-center space-x-2 p-2 text-gray-600 hover:text-primary-600 transition-colors"
                >
                  {session.user?.image ? (
                    <img 
                      src={session.user.image} 
                      alt={session.user.name || 'User'} 
                      className="w-6 h-6 rounded-full"
                    />
                  ) : (
                    <User className="w-5 h-5" />
                  )}
                  <span className="text-sm font-medium">{session.user?.name}</span>
                </Link>
                <button
                  onClick={() => signOut()}
                  className="p-2 text-gray-600 hover:text-red-600 transition-colors"
                  title="Sign out"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </>
            ) : (
              <Link 
                href="/auth/signin" 
                className="btn-primary"
              >
                Sign In
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-gray-600 hover:text-primary-600"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-4">
            <div className="space-y-4">
              {/* Mobile Search */}
              <SearchBar 
                placeholder="Search apps..."
              />

              {/* Mobile Navigation */}
              <nav className="space-y-2">
                <Link href="/" className="block py-2 text-gray-700 hover:text-primary-600 font-medium">
                  Home
                </Link>
                <Link href="/categories" className="block py-2 text-gray-700 hover:text-primary-600 font-medium">
                  Categories
                </Link>
                <Link href="/editorial" className="block py-2 text-gray-700 hover:text-primary-600 font-medium flex items-center space-x-2">
                  <PenTool className="w-4 h-4" />
                  <span>Editorial</span>
                </Link>
                <Link href="/top-charts" className="block py-2 text-gray-700 hover:text-primary-600 font-medium">
                  Top Charts
                </Link>
                <Link href="/analytics" className="block py-2 text-gray-700 hover:text-primary-600 font-medium">
                  Analytics
                </Link>
              </nav>

              {/* Mobile Authentication */}
              <div className="pt-4 border-t border-gray-200">
                {session ? (
                  <div className="space-y-2">
                    <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      {session.user?.image ? (
                        <img 
                          src={session.user.image} 
                          alt={session.user.name || 'User'} 
                          className="w-8 h-8 rounded-full"
                        />
                      ) : (
                        <User className="w-8 h-8 text-gray-400" />
                      )}
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">{session.user?.name}</p>
                        <p className="text-xs text-gray-500">{session.user?.email}</p>
                      </div>
                    </div>
                    <Link 
                      href="/profile" 
                      className="block py-2 text-gray-700 hover:text-primary-600 font-medium"
                    >
                      Profile
                    </Link>
                    <button
                      onClick={() => signOut()}
                      className="block w-full text-left py-2 text-red-600 hover:text-red-700 font-medium"
                    >
                      Sign Out
                    </button>
                  </div>
                ) : (
                  <Link 
                    href="/auth/signin" 
                    className="block w-full text-center py-2 px-4 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                  >
                    Sign In
                  </Link>
                )}
              </div>

              {/* Mobile Categories */}
              <div className="pt-4 border-t border-gray-200">
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Categories</h3>
                <div className="grid grid-cols-2 gap-2">
                  {categories.map((category) => (
                    <Link
                      key={category.name}
                      href={`/categories/${category.id}`}
                      className="flex items-center space-x-2 py-2 px-3 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <span>{category.icon}</span>
                      <span className="text-sm text-gray-700">{category.name}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
