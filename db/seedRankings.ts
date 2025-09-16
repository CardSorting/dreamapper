import { db } from './index'
import { apps } from './schema'
import { eq } from 'drizzle-orm'

// Function to generate random ranking data
function generateRankingData() {
  return {
    downloadCount: Math.floor(Math.random() * 10000000) + 1000,
    weeklyDownloads: Math.floor(Math.random() * 100000) + 100,
    monthlyDownloads: Math.floor(Math.random() * 500000) + 1000,
    trendingScore: Math.random() * 100,
    popularityScore: Math.random() * 100,
    isFeatured: Math.random() > 0.7,
    isEditorChoice: Math.random() > 0.9,
    isTrending: Math.random() > 0.8,
    isNewRelease: Math.random() > 0.85,
    releaseDate: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000),
    lastFeaturedDate: Math.random() > 0.7 ? new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000) : null,
    trendingStartDate: Math.random() > 0.8 ? new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000) : null,
    averageRating: Math.random() * 2 + 3, // Between 3.0 and 5.0
    ratingCount: Math.floor(Math.random() * 100000) + 100,
    fiveStarCount: Math.floor(Math.random() * 50000) + 50,
    fourStarCount: Math.floor(Math.random() * 30000) + 30,
    threeStarCount: Math.floor(Math.random() * 15000) + 15,
    twoStarCount: Math.floor(Math.random() * 5000) + 5,
    oneStarCount: Math.floor(Math.random() * 2000) + 2,
  }
}

export async function seedRankingData() {
  console.log('🎯 Seeding ranking data...')

  try {
    // Get all existing apps
    const existingApps = await db.select().from(apps)
    
    console.log(`📱 Found ${existingApps.length} apps to update`)

    // Update each app with ranking data
    for (const app of existingApps) {
      const rankingData = generateRankingData()
      
      await db.update(apps)
        .set({
          ...rankingData,
          updatedAt: new Date()
        })
        .where(eq(apps.id, app.id))
    }

    console.log('✅ Ranking data seeded successfully!')
  } catch (error) {
    console.error('❌ Error seeding ranking data:', error)
    throw error
  }
}

// Run if called directly
if (require.main === module) {
  seedRankingData()
    .then(() => {
      console.log('🎉 Seeding completed!')
      process.exit(0)
    })
    .catch((error) => {
      console.error('💥 Seeding failed:', error)
      process.exit(1)
    })
}
