'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useSession, signOut } from 'next-auth/react'
import { User, Download, Heart, CreditCard, Bell, Settings, LogOut, Edit3 } from 'lucide-react'
import { App } from '@/db/schema'
import { getApps } from '@/lib/clientApi'

export default function UserProfile() {
  const { data: session, status } = useSession()
  const [activeTab, setActiveTab] = useState<'profile' | 'downloads' | 'purchases' | 'wishlist' | 'notifications'>('profile')
  const [notifications, setNotifications] = useState<any[]>([])
  const [apps, setApps] = useState<App[]>([])
  const [userData, setUserData] = useState<any>(null)
  const [preferences, setPreferences] = useState({
    notifications: false,
    emailUpdates: false
  })

  useEffect(() => {
    const fetchData = async () => {
      try {
        const allApps = await getApps()
        setApps(allApps)
        
        // Fetch user data from API
        const response = await fetch('/api/user')
        if (response.ok) {
          const data = await response.json()
          setUserData(data.user)
          setNotifications(data.notifications || [])
          setPreferences({
            notifications: data.user?.preferences?.notifications || false,
            emailUpdates: data.user?.preferences?.emailUpdates || false
          })
        }
      } catch (error) {
        console.error('Failed to fetch data:', error)
      }
    }
    
    if (session) {
      fetchData()
    }
  }, [session])

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  if (!session) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Please sign in</h2>
          <p className="text-gray-600 mb-6">You need to be signed in to view your profile.</p>
          <Link href="/auth/signin" className="btn-primary">
            Sign In
          </Link>
        </div>
      </div>
    )
  }

  const markNotificationAsRead = (notificationId: string) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === notificationId ? { ...notif, isRead: true } : notif
      )
    )
  }

  const handlePreferenceChange = async (key: 'notifications' | 'emailUpdates', value: boolean) => {
    // Update local state immediately
    setPreferences(prev => ({
      ...prev,
      [key]: value
    }))

    // Update user data state
    setUserData((prev: any) => ({
      ...prev,
      preferences: {
        ...prev?.preferences,
        [key]: value
      }
    }))

    // TODO: Add API call to persist changes
    try {
      const response = await fetch('/api/user/preferences', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          [key]: value
        })
      })

      if (!response.ok) {
        // Revert on error
        setPreferences(prev => ({
          ...prev,
          [key]: !value
        }))
        setUserData((prev: any) => ({
          ...prev,
          preferences: {
            ...prev?.preferences,
            [key]: !value
          }
        }))
        console.error('Failed to update preferences')
      }
    } catch (error) {
      // Revert on error
      setPreferences(prev => ({
        ...prev,
        [key]: !value
      }))
      setUserData((prev: any) => ({
        ...prev,
        preferences: {
          ...prev?.preferences,
          [key]: !value
        }
      }))
      console.error('Failed to update preferences:', error)
    }
  }

  const unreadCount = notifications.filter(n => !n.isRead).length

  const getAppById = (appId: string) => apps.find(app => app.id === appId)

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="card p-6 sticky top-24">
              {/* User Info */}
              <div className="text-center mb-6">
                <div className="relative w-20 h-20 mx-auto mb-4">
                  {session.user?.image ? (
                    <Image
                      src={session.user.image}
                      alt={session.user.name || 'User'}
                      fill
                      className="rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-20 h-20 bg-gray-300 rounded-full flex items-center justify-center">
                      <User className="w-10 h-10 text-gray-600" />
                    </div>
                  )}
                </div>
                <h2 className="text-xl font-bold text-gray-900">{session.user?.name || 'User'}</h2>
                <p className="text-gray-600">{session.user?.email}</p>
                <p className="text-sm text-gray-500 mt-1">
                  Member since {userData?.createdAt ? new Date(userData.createdAt).toLocaleDateString() : 'Recently'}
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary-600">{userData?.totalDownloads || 0}</div>
                  <div className="text-sm text-gray-600">Downloads</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary-600">{userData?.purchases?.length || 0}</div>
                  <div className="text-sm text-gray-600">Purchases</div>
                </div>
              </div>

              {/* Navigation */}
              <nav className="space-y-2">
                <button
                  onClick={() => setActiveTab('profile')}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                    activeTab === 'profile' ? 'bg-primary-100 text-primary-700' : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <User className="w-5 h-5" />
                  <span>Profile</span>
                </button>
                <button
                  onClick={() => setActiveTab('downloads')}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                    activeTab === 'downloads' ? 'bg-primary-100 text-primary-700' : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Download className="w-5 h-5" />
                  <span>Downloads</span>
                </button>
                <button
                  onClick={() => setActiveTab('purchases')}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                    activeTab === 'purchases' ? 'bg-primary-100 text-primary-700' : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <CreditCard className="w-5 h-5" />
                  <span>Purchases</span>
                </button>
                <button
                  onClick={() => setActiveTab('wishlist')}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                    activeTab === 'wishlist' ? 'bg-primary-100 text-primary-700' : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Heart className="w-5 h-5" />
                  <span>Wishlist</span>
                </button>
                <button
                  onClick={() => setActiveTab('notifications')}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                    activeTab === 'notifications' ? 'bg-primary-100 text-primary-700' : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Bell className="w-5 h-5" />
                  <span>Notifications</span>
                  {unreadCount > 0 && (
                    <span className="bg-red-500 text-white text-xs rounded-full px-2 py-1">
                      {unreadCount}
                    </span>
                  )}
                </button>
              </nav>

              {/* Settings */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <button className="w-full flex items-center space-x-3 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                  <Settings className="w-5 h-5" />
                  <span>Settings</span>
                </button>
                <button 
                  onClick={() => signOut()}
                  className="w-full flex items-center space-x-3 px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors mt-2"
                >
                  <LogOut className="w-5 h-5" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {activeTab === 'profile' && (
              <div className="space-y-6">
                <div className="card p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-bold text-gray-900">Profile Information</h3>
                    <button className="btn-secondary flex items-center space-x-2">
                      <Edit3 className="w-4 h-4" />
                      <span>Edit</span>
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                      <input
                        type="text"
                        value={session.user?.name || ''}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        readOnly
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                      <input
                        type="email"
                        value={session.user?.email || ''}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        readOnly
                      />
                    </div>
                  </div>
                </div>

                <div className="card p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Preferences</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-gray-900">Push Notifications</div>
                        <div className="text-sm text-gray-600">Receive notifications about app updates and new releases</div>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input 
                          type="checkbox" 
                          checked={preferences.notifications} 
                          onChange={(e) => handlePreferenceChange('notifications', e.target.checked)}
                          className="sr-only peer" 
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                      </label>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-gray-900">Email Updates</div>
                        <div className="text-sm text-gray-600">Receive email notifications about your account</div>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input 
                          type="checkbox" 
                          checked={preferences.emailUpdates} 
                          onChange={(e) => handlePreferenceChange('emailUpdates', e.target.checked)}
                          className="sr-only peer" 
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'downloads' && (
              <div className="space-y-6">
                <div className="card p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Downloaded Apps</h3>
                  <div className="space-y-4">
                    {userData?.downloads?.map((download: any) => {
                      const app = getAppById(download.appId)
                      if (!app) return null
                      
                      return (
                        <div key={download.id} className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg">
                          <div className="relative w-12 h-12 rounded-lg overflow-hidden">
                            <Image
                              src={app.images && app.images[0] && app.images[0].trim() ? app.images[0] : '/placeholder-icon.png'}
                              alt={app.name}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-900">{app.name}</h4>
                            <p className="text-sm text-gray-600">{app.creator}</p>
                            <p className="text-xs text-gray-500">
                              Downloaded {new Date(download.downloadDate).toLocaleDateString()} • v{download.version}
                            </p>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="text-sm text-green-600 font-medium">Installed</span>
                            <button className="btn-secondary text-sm">Open</button>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'purchases' && (
              <div className="space-y-6">
                <div className="card p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Purchase History</h3>
                  <div className="space-y-4">
                    {userData?.purchases?.map((purchase: any) => {
                      const app = getAppById(purchase.appId)
                      if (!app) return null
                      
                      return (
                        <div key={purchase.id} className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg">
                          <div className="relative w-12 h-12 rounded-lg overflow-hidden">
                            <Image
                              src={app.images && app.images[0] && app.images[0].trim() ? app.images[0] : '/placeholder-icon.png'}
                              alt={app.name}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-900">{app.name}</h4>
                            <p className="text-sm text-gray-600">{app.creator}</p>
                            <p className="text-xs text-gray-500">
                              Purchased {new Date(purchase.purchaseDate).toLocaleDateString()} • {purchase.paymentMethod}
                            </p>
                          </div>
                          <div className="text-right">
                            <div className="font-semibold text-gray-900">${purchase.price}</div>
                            <div className="text-xs text-gray-500">{purchase.transactionId}</div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'wishlist' && (
              <div className="space-y-6">
                <div className="card p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Wishlist</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {userData?.wishlist?.map((appId: any) => {
                      const app = getAppById(appId)
                      if (!app) return null
                      
                      return (
                        <div key={appId} className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg">
                          <div className="relative w-12 h-12 rounded-lg overflow-hidden">
                            <Image
                              src={app.images && app.images[0] && app.images[0].trim() ? app.images[0] : '/placeholder-icon.png'}
                              alt={app.name}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-900">{app.name}</h4>
                            <p className="text-sm text-gray-600">{app.creator}</p>
                            <div className="flex items-center space-x-2 mt-1">
                              <div className="flex items-center space-x-1">
                                <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                                <span className="text-xs text-gray-600">{app.rating}</span>
                              </div>
                              <span className="text-xs text-gray-500">•</span>
                              <span className="text-xs text-gray-500">{app.category}</span>
                            </div>
                          </div>
                          <div className="flex flex-col space-y-2">
                            <button className="btn-primary text-sm">Download</button>
                            <button className="text-sm text-gray-500 hover:text-red-500">Remove</button>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div className="space-y-6">
                <div className="card p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-bold text-gray-900">Notifications</h3>
                    <button className="text-sm text-primary-600 hover:text-primary-700">
                      Mark all as read
                    </button>
                  </div>
                  <div className="space-y-4">
                    {notifications.map((notification) => (
                      <div
                        key={notification.id}
                        className={`p-4 rounded-lg border ${
                          notification.isRead ? 'bg-gray-50 border-gray-200' : 'bg-white border-primary-200'
                        }`}
                      >
                        <div className="flex items-start space-x-3">
                          <div className={`w-2 h-2 rounded-full mt-2 ${
                            notification.isRead ? 'bg-gray-300' : 'bg-primary-600'
                          }`}></div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-900">{notification.title}</h4>
                            <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
                            <p className="text-xs text-gray-500 mt-2">
                              {new Date(notification.createdAt).toLocaleDateString()}
                            </p>
                          </div>
                          {!notification.isRead && (
                            <button
                              onClick={() => markNotificationAsRead(notification.id)}
                              className="text-sm text-primary-600 hover:text-primary-700"
                            >
                              Mark as read
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
