'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { User, Download, Heart, CreditCard, Bell, Settings, LogOut, Edit3 } from 'lucide-react'
import { currentUser, userDownloads, userPurchases, userNotifications } from '@/lib/userData'
import { apps } from '@/lib/mockData'

export default function UserProfile() {
  const [activeTab, setActiveTab] = useState<'profile' | 'downloads' | 'purchases' | 'wishlist' | 'notifications'>('profile')
  const [notifications, setNotifications] = useState(userNotifications)

  const markNotificationAsRead = (notificationId: string) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === notificationId ? { ...notif, isRead: true } : notif
      )
    )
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
                  <Image
                    src={currentUser.avatar}
                    alt={currentUser.name}
                    fill
                    className="rounded-full object-cover"
                  />
                </div>
                <h2 className="text-xl font-bold text-gray-900">{currentUser.name}</h2>
                <p className="text-gray-600">{currentUser.email}</p>
                <p className="text-sm text-gray-500 mt-1">
                  Member since {new Date(currentUser.joinDate).toLocaleDateString()}
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary-600">{currentUser.totalDownloads}</div>
                  <div className="text-sm text-gray-600">Downloads</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary-600">{currentUser.purchases.length}</div>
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
                <button className="w-full flex items-center space-x-3 px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors mt-2">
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
                        value={currentUser.name}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        readOnly
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                      <input
                        type="email"
                        value={currentUser.email}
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
                        <input type="checkbox" checked={currentUser.preferences.notifications} className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                      </label>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-gray-900">Email Updates</div>
                        <div className="text-sm text-gray-600">Receive email notifications about your account</div>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" checked={currentUser.preferences.emailUpdates} className="sr-only peer" />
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
                    {userDownloads.map((download) => {
                      const app = getAppById(download.appId)
                      if (!app) return null
                      
                      return (
                        <div key={download.id} className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg">
                          <div className="relative w-12 h-12 rounded-lg overflow-hidden">
                            <Image
                              src={app.icon}
                              alt={app.name}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-900">{app.name}</h4>
                            <p className="text-sm text-gray-600">{app.developer}</p>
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
                    {userPurchases.map((purchase) => {
                      const app = getAppById(purchase.appId)
                      if (!app) return null
                      
                      return (
                        <div key={purchase.id} className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg">
                          <div className="relative w-12 h-12 rounded-lg overflow-hidden">
                            <Image
                              src={app.icon}
                              alt={app.name}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-900">{app.name}</h4>
                            <p className="text-sm text-gray-600">{app.developer}</p>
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
                    {currentUser.wishlist.map((appId) => {
                      const app = getAppById(appId)
                      if (!app) return null
                      
                      return (
                        <div key={appId} className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg">
                          <div className="relative w-12 h-12 rounded-lg overflow-hidden">
                            <Image
                              src={app.icon}
                              alt={app.name}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-900">{app.name}</h4>
                            <p className="text-sm text-gray-600">{app.developer}</p>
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
                            {app.isFree ? (
                              <button className="btn-primary text-sm">Download</button>
                            ) : (
                              <button className="btn-primary text-sm">${app.price}</button>
                            )}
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
