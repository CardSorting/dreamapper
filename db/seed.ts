import { db } from './index'
import { categories, apps, reviews } from './schema'
import { categories as mockCategories, apps as mockApps, reviews as mockReviews } from '../lib/mockData'

async function seed() {
  console.log('🌱 Seeding database...')

  try {
    // Clear existing data
    await db.delete(reviews)
    await db.delete(apps)
    await db.delete(categories)

    // Insert categories
    console.log('📁 Inserting categories...')
    await db.insert(categories).values(
      mockCategories.map(category => ({
        id: category.id,
        name: category.name,
        icon: category.icon,
        appCount: category.appCount,
        featuredApps: category.featuredApps,
      }))
    )

    // Insert apps
    console.log('📱 Inserting apps...')
    await db.insert(apps).values(
      mockApps.map(app => ({
        id: app.id,
        name: app.name,
        developer: app.developer,
        category: app.category,
        rating: app.rating,
        reviewCount: app.reviewCount,
        price: app.price,
        isFree: app.isFree,
        icon: app.icon,
        screenshots: app.screenshots,
        description: app.description,
        longDescription: app.longDescription,
        version: app.version,
        size: app.size,
        ageRating: app.ageRating,
        lastUpdated: app.lastUpdated,
        features: app.features,
        tags: app.tags,
      }))
    )

    // Insert reviews
    console.log('⭐ Inserting reviews...')
    await db.insert(reviews).values(
      mockReviews.map(review => ({
        id: review.id,
        appId: review.appId,
        userName: review.userName,
        userAvatar: review.userAvatar,
        rating: review.rating,
        title: review.title,
        content: review.content,
        date: review.date,
        helpful: review.helpful,
      }))
    )

    console.log('✅ Database seeded successfully!')
  } catch (error) {
    console.error('❌ Error seeding database:', error)
    throw error
  }
}

// Run the seed function if this file is executed directly
if (require.main === module) {
  seed()
    .then(() => {
      console.log('🎉 Seeding completed!')
      process.exit(0)
    })
    .catch((error) => {
      console.error('💥 Seeding failed:', error)
      process.exit(1)
    })
}

export { seed }
