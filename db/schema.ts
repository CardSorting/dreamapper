import { pgTable, text, integer, real, timestamp, json, boolean, uuid } from 'drizzle-orm/pg-core'

export const categories = pgTable('categories', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  icon: text('icon').notNull(),
  appCount: integer('app_count').notNull(),
  featuredApps: json('featured_apps').notNull().$type<string[]>(),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow()
})

export const apps = pgTable('apps', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  developer: text('developer').notNull(),
  category: text('category').notNull(),
  rating: real('rating').notNull(),
  reviewCount: integer('review_count').notNull(),
  price: real('price').notNull(),
  isFree: boolean('is_free').notNull(),
  icon: text('icon').notNull(),
  screenshots: json('screenshots').notNull().$type<string[]>(),
  description: text('description').notNull(),
  longDescription: text('long_description').notNull(),
  version: text('version').notNull(),
  size: text('size').notNull(),
  ageRating: text('age_rating').notNull(),
  lastUpdated: text('last_updated').notNull(),
  features: json('features').notNull().$type<string[]>(),
  tags: json('tags').notNull().$type<string[]>(),
  
  // Enhanced ranking fields
  downloadCount: integer('download_count').notNull().default(0),
  weeklyDownloads: integer('weekly_downloads').notNull().default(0),
  monthlyDownloads: integer('monthly_downloads').notNull().default(0),
  trendingScore: real('trending_score').notNull().default(0),
  popularityScore: real('popularity_score').notNull().default(0),
  isFeatured: boolean('is_featured').notNull().default(false),
  isEditorChoice: boolean('is_editor_choice').notNull().default(false),
  isTrending: boolean('is_trending').notNull().default(false),
  isNewRelease: boolean('is_new_release').notNull().default(false),
  releaseDate: timestamp('release_date').notNull().defaultNow(),
  lastFeaturedDate: timestamp('last_featured_date'),
  trendingStartDate: timestamp('trending_start_date'),
  averageRating: real('average_rating').notNull().default(0),
  ratingCount: integer('rating_count').notNull().default(0),
  fiveStarCount: integer('five_star_count').notNull().default(0),
  fourStarCount: integer('four_star_count').notNull().default(0),
  threeStarCount: integer('three_star_count').notNull().default(0),
  twoStarCount: integer('two_star_count').notNull().default(0),
  oneStarCount: integer('one_star_count').notNull().default(0),
  
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow()
})

export const reviews = pgTable('reviews', {
  id: text('id').primaryKey(),
  appId: text('app_id').notNull().references(() => apps.id, { onDelete: 'cascade' }),
  userName: text('user_name').notNull(),
  userAvatar: text('user_avatar').notNull(),
  rating: integer('rating').notNull(),
  title: text('title').notNull(),
  content: text('content').notNull(),
  date: text('date').notNull(),
  helpful: integer('helpful').notNull().default(0),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow()
})

// Auth.js tables
export const users = pgTable('users', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull().unique(),
  emailVerified: timestamp('email_verified'),
  image: text('image'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow()
})

export const accounts = pgTable('accounts', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  type: text('type').notNull(),
  provider: text('provider').notNull(),
  providerAccountId: text('provider_account_id').notNull(),
  refresh_token: text('refresh_token'),
  access_token: text('access_token'),
  expires_at: integer('expires_at'),
  token_type: text('token_type'),
  scope: text('scope'),
  id_token: text('id_token'),
  session_state: text('session_state'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow()
})

export const sessions = pgTable('sessions', {
  sessionToken: text('session_token').primaryKey(),
  userId: text('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  expires: timestamp('expires').notNull(),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow()
})

export const verificationTokens = pgTable('verification_tokens', {
  identifier: text('identifier').notNull(),
  token: text('token').notNull().unique(),
  expires: timestamp('expires').notNull(),
  createdAt: timestamp('created_at').notNull().defaultNow()
})

// User preferences and data tables
export const userPreferences = pgTable('user_preferences', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  notifications: boolean('notifications').notNull().default(true),
  emailUpdates: boolean('email_updates').notNull().default(true),
  darkMode: boolean('dark_mode').notNull().default(false),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow()
})

export const userDownloads = pgTable('user_downloads', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  appId: text('app_id').notNull().references(() => apps.id, { onDelete: 'cascade' }),
  downloadDate: timestamp('download_date').notNull().defaultNow(),
  installDate: timestamp('install_date'),
  isInstalled: boolean('is_installed').notNull().default(true),
  version: text('version').notNull(),
  size: text('size').notNull(),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow()
})

export const userPurchases = pgTable('user_purchases', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  appId: text('app_id').notNull().references(() => apps.id, { onDelete: 'cascade' }),
  purchaseDate: timestamp('purchase_date').notNull().defaultNow(),
  price: real('price').notNull(),
  paymentMethod: text('payment_method').notNull(),
  transactionId: text('transaction_id').notNull(),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow()
})

export const userWishlist = pgTable('user_wishlist', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  appId: text('app_id').notNull().references(() => apps.id, { onDelete: 'cascade' }),
  createdAt: timestamp('created_at').notNull().defaultNow()
})

export const userNotifications = pgTable('user_notifications', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  type: text('type').notNull().$type<'app_update' | 'new_release' | 'sale' | 'review_response' | 'wishlist_sale'>(),
  title: text('title').notNull(),
  message: text('message').notNull(),
  appId: text('app_id').references(() => apps.id, { onDelete: 'cascade' }),
  isRead: boolean('is_read').notNull().default(false),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow()
})

// Type exports for TypeScript
export type Category = typeof categories.$inferSelect
export type NewCategory = typeof categories.$inferInsert
export type App = typeof apps.$inferSelect
export type NewApp = typeof apps.$inferInsert
export type Review = typeof reviews.$inferSelect
export type NewReview = typeof reviews.$inferInsert

// Auth.js types
export type User = typeof users.$inferSelect
export type NewUser = typeof users.$inferInsert
export type Account = typeof accounts.$inferSelect
export type NewAccount = typeof accounts.$inferInsert
export type Session = typeof sessions.$inferSelect
export type NewSession = typeof sessions.$inferInsert
export type VerificationToken = typeof verificationTokens.$inferSelect
export type NewVerificationToken = typeof verificationTokens.$inferInsert

// User data types
export type UserPreference = typeof userPreferences.$inferSelect
export type NewUserPreference = typeof userPreferences.$inferInsert
export type UserDownload = typeof userDownloads.$inferSelect
export type NewUserDownload = typeof userDownloads.$inferInsert
export type UserPurchase = typeof userPurchases.$inferSelect
export type NewUserPurchase = typeof userPurchases.$inferInsert
export type UserWishlistItem = typeof userWishlist.$inferSelect
export type NewUserWishlistItem = typeof userWishlist.$inferInsert
export type UserNotification = typeof userNotifications.$inferSelect
export type NewUserNotification = typeof userNotifications.$inferInsert
