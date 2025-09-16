import { pgTable, text, integer, real, timestamp, json, boolean } from 'drizzle-orm/pg-core'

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

// Type exports for TypeScript
export type Category = typeof categories.$inferSelect
export type NewCategory = typeof categories.$inferInsert
export type App = typeof apps.$inferSelect
export type NewApp = typeof apps.$inferInsert
export type Review = typeof reviews.$inferSelect
export type NewReview = typeof reviews.$inferInsert
