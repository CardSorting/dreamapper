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

export const aiModels = pgTable('ai_models', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  creator: text('creator').notNull(),
  category: text('category').notNull(),
  modelType: text('model_type').notNull(), // Checkpoint, LORA, TextualInversion, etc.
  baseModel: text('base_model').notNull(), // Stable Diffusion, SDXL, etc.
  
  // CivitAI specific fields
  civitaiId: integer('civitai_id').unique(),
  civitaiVersionId: integer('civitai_version_id'),
  
  // Model details
  description: text('description').notNull(),
  longDescription: text('long_description').notNull(),
  version: text('version').notNull(),
  size: text('size').notNull(),
  downloadUrl: text('download_url'),
  
  // AI Model specific
  trainedWords: json('trained_words').$type<string[]>(),
  tags: json('tags').notNull().$type<string[]>(),
  images: json('images').notNull().$type<string[]>(),
  
  // Ratings and stats
  rating: real('rating').notNull().default(0),
  ratingCount: integer('rating_count').notNull().default(0),
  downloadCount: integer('download_count').notNull().default(0),
  favoriteCount: integer('favorite_count').notNull().default(0),
  commentCount: integer('comment_count').notNull().default(0),
  
  // Status flags
  nsfw: boolean('nsfw').notNull().default(false),
  isFeatured: boolean('is_featured').notNull().default(false),
  isEditorChoice: boolean('is_editor_choice').notNull().default(false),
  isTrending: boolean('is_trending').notNull().default(false),
  isNewRelease: boolean('is_new_release').notNull().default(false),
  
  // Timestamps
  releaseDate: timestamp('release_date').notNull().defaultNow(),
  lastUpdated: timestamp('last_updated').notNull().defaultNow(),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow()
})

export const reviews = pgTable('reviews', {
  id: text('id').primaryKey(),
  modelId: text('model_id').notNull().references(() => aiModels.id, { onDelete: 'cascade' }),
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
  modelId: text('model_id').notNull().references(() => aiModels.id, { onDelete: 'cascade' }),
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
  modelId: text('model_id').notNull().references(() => aiModels.id, { onDelete: 'cascade' }),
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
  modelId: text('model_id').notNull().references(() => aiModels.id, { onDelete: 'cascade' }),
  createdAt: timestamp('created_at').notNull().defaultNow()
})

export const userNotifications = pgTable('user_notifications', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  type: text('type').notNull().$type<'model_update' | 'new_release' | 'featured' | 'review_response' | 'wishlist_featured'>(),
  title: text('title').notNull(),
  message: text('message').notNull(),
  modelId: text('model_id').references(() => aiModels.id, { onDelete: 'cascade' }),
  isRead: boolean('is_read').notNull().default(false),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow()
})

// Type exports for TypeScript
export type Category = typeof categories.$inferSelect
export type NewCategory = typeof categories.$inferInsert
export type AIModel = typeof aiModels.$inferSelect
export type NewAIModel = typeof aiModels.$inferInsert
export type Review = typeof reviews.$inferSelect
export type NewReview = typeof reviews.$inferInsert

// Legacy App type for backward compatibility
export type App = AIModel
export type NewApp = NewAIModel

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
