import { db } from './index'
import { categories, apps, reviews } from './schema'

async function seed() {
  console.log('🌱 Seeding database...')

  try {
    // Clear existing data
    await db.delete(reviews)
    await db.delete(apps)
    await db.delete(categories)

    // Insert categories
    console.log('📁 Inserting categories...')
    const sampleCategories = [
      { id: 'games', name: 'Games', icon: '🎮', appCount: 1250, featuredApps: ['clash-royale', 'among-us', 'minecraft'] },
      { id: 'productivity', name: 'Productivity', icon: '📊', appCount: 890, featuredApps: ['notion', 'slack', 'trello'] },
      { id: 'photo-video', name: 'Photo & Video', icon: '📸', appCount: 650, featuredApps: ['instagram', 'tiktok', 'vsco'] },
      { id: 'social', name: 'Social', icon: '👥', appCount: 420, featuredApps: ['twitter', 'discord', 'telegram'] },
      { id: 'education', name: 'Education', icon: '📚', appCount: 780, featuredApps: ['duolingo', 'khan-academy', 'coursera'] },
      { id: 'health', name: 'Health', icon: '💪', appCount: 320, featuredApps: ['myfitnesspal', 'headspace', 'strava'] },
      { id: 'music', name: 'Music', icon: '🎵', appCount: 180, featuredApps: ['spotify', 'apple-music', 'soundcloud'] },
      { id: 'news', name: 'News', icon: '📰', appCount: 250, featuredApps: ['bbc-news', 'cnn', 'reuters'] },
    ]
    
    await db.insert(categories).values(sampleCategories)

    // Insert apps
    console.log('📱 Inserting apps...')
    const sampleApps = [
      {
        id: 'clash-royale',
        name: 'Clash Royale',
        developer: 'Supercell',
        category: 'Games',
        rating: 4.6,
        reviewCount: 2840000,
        price: 0,
        isFree: true,
        icon: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=200&h=200&fit=crop&crop=center',
        screenshots: [
          'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&h=600&fit=crop',
          'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=800&h=600&fit=crop',
          'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&h=600&fit=crop',
        ],
        description: 'Enter the Arena! Build your Battle Deck and outsmart the enemy in fast real-time battles.',
        longDescription: 'Clash Royale is a real-time, head-to-head battle game set in the Clash Universe.',
        version: '3.4.1',
        size: '156 MB',
        ageRating: '9+',
        lastUpdated: '2024-01-15',
        features: ['Real-time battles', 'Card collection', 'Clan wars', 'Tournaments'],
        tags: ['strategy', 'multiplayer', 'real-time', 'cards'],
        // New ranking fields
        downloadCount: 500000000,
        weeklyDownloads: 1000000,
        monthlyDownloads: 5000000,
        trendingScore: 95.5,
        popularityScore: 98.2,
        isFeatured: true,
        isEditorChoice: false,
        isTrending: true,
        isNewRelease: false,
        releaseDate: new Date('2016-03-02'),
        averageRating: 4.6,
        ratingCount: 2840000,
        fiveStarCount: 2000000,
        fourStarCount: 500000,
        threeStarCount: 200000,
        twoStarCount: 100000,
        oneStarCount: 40000,
      },
      {
        id: 'notion',
        name: 'Notion',
        developer: 'Notion Labs',
        category: 'Productivity',
        rating: 4.7,
        reviewCount: 150000,
        price: 0,
        isFree: true,
        icon: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=200&h=200&fit=crop&crop=center',
        screenshots: [
          'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=600&fit=crop',
          'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
        ],
        description: 'All-in-one workspace for notes, docs, wikis, and project management.',
        longDescription: 'Notion is a powerful all-in-one workspace that combines notes, docs, wikis, and project management.',
        version: '2.1.0',
        size: '89 MB',
        ageRating: '4+',
        lastUpdated: '2024-01-10',
        features: ['Notes', 'Docs', 'Wikis', 'Project management'],
        tags: ['productivity', 'notes', 'collaboration', 'organization'],
        // New ranking fields
        downloadCount: 10000000,
        weeklyDownloads: 50000,
        monthlyDownloads: 200000,
        trendingScore: 88.3,
        popularityScore: 92.1,
        isFeatured: true,
        isEditorChoice: true,
        isTrending: false,
        isNewRelease: false,
        releaseDate: new Date('2018-06-01'),
        averageRating: 4.7,
        ratingCount: 150000,
        fiveStarCount: 120000,
        fourStarCount: 20000,
        threeStarCount: 8000,
        twoStarCount: 1500,
        oneStarCount: 500,
      },
    ]
    
    await db.insert(apps).values(sampleApps)

    // Insert reviews
    console.log('⭐ Inserting reviews...')
    const sampleReviews = [
      {
        id: 'review-1',
        appId: 'clash-royale',
        userName: 'Gamer123',
        userAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
        rating: 5,
        title: 'Amazing game!',
        content: 'Love this game, been playing for years. Great strategy and fun battles.',
        date: '2024-01-10',
        helpful: 25,
      },
      {
        id: 'review-2',
        appId: 'notion',
        userName: 'ProductivityPro',
        userAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
        rating: 5,
        title: 'Perfect for organization',
        content: 'Notion has completely changed how I organize my work and personal life.',
        date: '2024-01-08',
        helpful: 18,
      },
    ]
    
    await db.insert(reviews).values(sampleReviews)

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
