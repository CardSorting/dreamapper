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
      {
        id: 'spotify',
        name: 'Spotify',
        developer: 'Spotify AB',
        category: 'Music',
        rating: 4.8,
        reviewCount: 5000000,
        price: 9.99,
        isFree: false,
        icon: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=200&h=200&fit=crop&crop=center',
        screenshots: [
          'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=600&fit=crop',
          'https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=800&h=600&fit=crop',
        ],
        description: 'Music streaming service with millions of songs and podcasts.',
        longDescription: 'Spotify is a digital music service that gives you access to millions of songs.',
        version: '8.8.0',
        size: '120 MB',
        ageRating: '12+',
        lastUpdated: '2024-01-20',
        features: ['Music streaming', 'Podcasts', 'Offline listening', 'Playlists'],
        tags: ['music', 'streaming', 'podcasts', 'audio'],
        // New ranking fields
        downloadCount: 1000000000,
        weeklyDownloads: 2000000,
        monthlyDownloads: 10000000,
        trendingScore: 92.1,
        popularityScore: 96.8,
        isFeatured: false,
        isEditorChoice: true,
        isTrending: false,
        isNewRelease: false,
        releaseDate: new Date('2008-10-07'),
        averageRating: 4.8,
        ratingCount: 5000000,
        fiveStarCount: 4000000,
        fourStarCount: 800000,
        threeStarCount: 150000,
        twoStarCount: 40000,
        oneStarCount: 10000,
      },
      {
        id: 'chatgpt',
        name: 'ChatGPT',
        developer: 'OpenAI',
        category: 'Productivity',
        rating: 4.9,
        reviewCount: 200000,
        price: 0,
        isFree: true,
        icon: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=200&h=200&fit=crop&crop=center',
        screenshots: [
          'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop',
          'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop',
        ],
        description: 'AI-powered chatbot for conversations and assistance.',
        longDescription: 'ChatGPT is an AI chatbot that can help with various tasks and conversations.',
        version: '1.0.0',
        size: '45 MB',
        ageRating: '17+',
        lastUpdated: '2024-01-25',
        features: ['AI Chat', 'Text generation', 'Code assistance', 'Creative writing'],
        tags: ['ai', 'chatbot', 'productivity', 'assistant'],
        // New ranking fields
        downloadCount: 50000000,
        weeklyDownloads: 500000,
        monthlyDownloads: 2000000,
        trendingScore: 99.5,
        popularityScore: 94.2,
        isFeatured: true,
        isEditorChoice: true,
        isTrending: true,
        isNewRelease: true,
        releaseDate: new Date('2024-01-01'),
        averageRating: 4.9,
        ratingCount: 200000,
        fiveStarCount: 180000,
        fourStarCount: 15000,
        threeStarCount: 4000,
        twoStarCount: 800,
        oneStarCount: 200,
      },
      {
        id: 'minecraft',
        name: 'Minecraft',
        developer: 'Mojang Studios',
        category: 'Games',
        rating: 4.5,
        reviewCount: 10000000,
        price: 6.99,
        isFree: false,
        icon: 'https://images.unsplash.com/photo-1606503153255-59d8d8f7c7c8?w=200&h=200&fit=crop&crop=center',
        screenshots: [
          'https://images.unsplash.com/photo-1606503153255-59d8d8f7c7c8?w=800&h=600&fit=crop',
          'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=800&h=600&fit=crop',
        ],
        description: 'Build, explore, and survive in infinite worlds.',
        longDescription: 'Minecraft is a game about placing blocks and going on adventures.',
        version: '1.20.0',
        size: '200 MB',
        ageRating: '7+',
        lastUpdated: '2024-01-12',
        features: ['Creative building', 'Survival mode', 'Multiplayer', 'Mods'],
        tags: ['sandbox', 'building', 'survival', 'creative'],
        // New ranking fields
        downloadCount: 300000000,
        weeklyDownloads: 800000,
        monthlyDownloads: 3000000,
        trendingScore: 85.2,
        popularityScore: 89.7,
        isFeatured: false,
        isEditorChoice: false,
        isTrending: false,
        isNewRelease: false,
        releaseDate: new Date('2009-05-17'),
        averageRating: 4.5,
        ratingCount: 10000000,
        fiveStarCount: 7000000,
        fourStarCount: 2000000,
        threeStarCount: 800000,
        twoStarCount: 150000,
        oneStarCount: 50000,
      },
      {
        id: 'instagram',
        name: 'Instagram',
        developer: 'Meta',
        category: 'Social',
        rating: 4.3,
        reviewCount: 15000000,
        price: 0,
        isFree: true,
        icon: 'https://images.unsplash.com/photo-1611162616475-46b635cb6868?w=200&h=200&fit=crop&crop=center',
        screenshots: [
          'https://images.unsplash.com/photo-1611162616475-46b635cb6868?w=800&h=600&fit=crop',
          'https://images.unsplash.com/photo-1611605698335-8b1569810432?w=800&h=600&fit=crop',
        ],
        description: 'Share photos and videos with friends and family.',
        longDescription: 'Instagram is a photo and video sharing social networking service.',
        version: '300.0.0',
        size: '150 MB',
        ageRating: '12+',
        lastUpdated: '2024-01-18',
        features: ['Photo sharing', 'Stories', 'Reels', 'Messaging'],
        tags: ['social', 'photos', 'videos', 'sharing'],
        // New ranking fields
        downloadCount: 2000000000,
        weeklyDownloads: 5000000,
        monthlyDownloads: 20000000,
        trendingScore: 78.9,
        popularityScore: 95.3,
        isFeatured: false,
        isEditorChoice: false,
        isTrending: false,
        isNewRelease: false,
        releaseDate: new Date('2010-10-06'),
        averageRating: 4.3,
        ratingCount: 15000000,
        fiveStarCount: 9000000,
        fourStarCount: 4000000,
        threeStarCount: 1500000,
        twoStarCount: 400000,
        oneStarCount: 100000,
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
