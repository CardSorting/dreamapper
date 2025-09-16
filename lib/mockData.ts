export interface App {
  id: string
  name: string
  developer: string
  category: string
  rating: number
  reviewCount: number
  price: number
  isFree: boolean
  icon: string
  screenshots: string[]
  description: string
  longDescription: string
  version: string
  size: string
  ageRating: string
  lastUpdated: string
  features: string[]
  tags: string[]
}

export interface Review {
  id: string
  appId: string
  userName: string
  userAvatar: string
  rating: number
  title: string
  content: string
  date: string
  helpful: number
}

export interface Category {
  id: string
  name: string
  icon: string
  appCount: number
  featuredApps: string[]
}

export const categories: Category[] = [
  { id: 'games', name: 'Games', icon: '🎮', appCount: 1250, featuredApps: ['clash-royale', 'among-us', 'minecraft'] },
  { id: 'productivity', name: 'Productivity', icon: '📊', appCount: 890, featuredApps: ['notion', 'slack', 'trello'] },
  { id: 'photo-video', name: 'Photo & Video', icon: '📸', appCount: 650, featuredApps: ['instagram', 'tiktok', 'vsco'] },
  { id: 'social', name: 'Social', icon: '👥', appCount: 420, featuredApps: ['twitter', 'discord', 'telegram'] },
  { id: 'education', name: 'Education', icon: '📚', appCount: 780, featuredApps: ['duolingo', 'khan-academy', 'coursera'] },
  { id: 'health', name: 'Health', icon: '💪', appCount: 320, featuredApps: ['myfitnesspal', 'headspace', 'strava'] },
  { id: 'music', name: 'Music', icon: '🎵', appCount: 180, featuredApps: ['spotify', 'apple-music', 'soundcloud'] },
  { id: 'news', name: 'News', icon: '📰', appCount: 250, featuredApps: ['bbc-news', 'cnn', 'reuters'] },
]

export const apps: App[] = [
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
    longDescription: 'Clash Royale is a real-time, head-to-head battle game set in the Clash Universe. Collect and upgrade dozens of cards featuring the Clash of Clans troops, spells and defenses you know and love, as well as the Royales: Princes, Knights, Baby Dragons and more. Knock the enemy King and Princesses from their towers to defeat your opponents and win Trophies, Crowns and glory in the Arena.',
    version: '3.4.1',
    size: '156 MB',
    ageRating: '9+',
    lastUpdated: '2024-01-15',
    features: ['Real-time battles', 'Card collection', 'Clan wars', 'Tournaments'],
    tags: ['strategy', 'multiplayer', 'real-time', 'cards']
  },
  {
    id: 'notion',
    name: 'Notion',
    developer: 'Notion Labs',
    category: 'Productivity',
    rating: 4.7,
    reviewCount: 125000,
    price: 0,
    isFree: true,
    icon: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=200&h=200&fit=crop&crop=center',
    screenshots: [
      'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
    ],
    description: 'Write, plan, share. With Notion, all your work, knowledge, and play live in one place.',
    longDescription: 'Notion is a single space where you can think, write, and plan. Capture thoughts, manage projects, or even run an entire company — and do it exactly the way you want. Notion is as simple or as powerful as you need it to be.',
    version: '2.1.15',
    size: '89 MB',
    ageRating: '4+',
    lastUpdated: '2024-01-20',
    features: ['Note-taking', 'Project management', 'Database', 'Collaboration'],
    tags: ['productivity', 'notes', 'organization', 'collaboration']
  },
  {
    id: 'spotify',
    name: 'Spotify',
    developer: 'Spotify AB',
    category: 'Music',
    rating: 4.5,
    reviewCount: 5200000,
    price: 9.99,
    isFree: false,
    icon: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=200&h=200&fit=crop&crop=center',
    screenshots: [
      'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=600&fit=crop',
    ],
    description: 'Music and podcasts for everyone. Listen to millions of songs and podcasts on your device.',
    longDescription: 'With Spotify, you can play millions of songs and podcasts for free. Stream music and podcasts, discover albums, playlists or even single songs for free on your mobile or tablet. Subscribe to Spotify Premium to download and listen offline wherever you are.',
    version: '8.8.96',
    size: '134 MB',
    ageRating: '12+',
    lastUpdated: '2024-01-18',
    features: ['Music streaming', 'Podcasts', 'Offline listening', 'Playlists'],
    tags: ['music', 'streaming', 'podcasts', 'audio']
  },
  {
    id: 'instagram',
    name: 'Instagram',
    developer: 'Meta',
    category: 'Photo & Video',
    rating: 4.3,
    reviewCount: 8900000,
    price: 0,
    isFree: true,
    icon: 'https://images.unsplash.com/photo-1611162616475-46b635cb6868?w=200&h=200&fit=crop&crop=center',
    screenshots: [
      'https://images.unsplash.com/photo-1611162616475-46b635cb6868?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1611605698335-8b1569810432?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1611162616475-46b635cb6868?w=800&h=600&fit=crop',
    ],
    description: 'Create an account or log in to Instagram - A simple, fun & creative way to capture, edit & share photos, videos & messages.',
    longDescription: 'Instagram is a free photo and video sharing app available on iPhone and Android. People can upload photos or videos to our service and share them with their followers or with a select group of friends. They can also view, comment and like posts shared by their friends on Instagram.',
    version: '295.0.0',
    size: '167 MB',
    ageRating: '12+',
    lastUpdated: '2024-01-22',
    features: ['Photo sharing', 'Stories', 'Reels', 'Live streaming'],
    tags: ['social', 'photos', 'videos', 'sharing']
  },
  {
    id: 'duolingo',
    name: 'Duolingo',
    developer: 'Duolingo',
    category: 'Education',
    rating: 4.6,
    reviewCount: 2100000,
    price: 0,
    isFree: true,
    icon: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=200&h=200&fit=crop&crop=center',
    screenshots: [
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&h=600&fit=crop',
    ],
    description: 'Learn a new language with the world\'s most-downloaded education app! Duolingo is the fun, free app for learning 40+ languages.',
    longDescription: 'Duolingo is the world\'s most popular way to learn a language. It\'s 100% free, fun and science-based. Practice online on duolingo.com or on the apps!',
    version: '5.141.4',
    size: '78 MB',
    ageRating: '4+',
    lastUpdated: '2024-01-19',
    features: ['Language learning', 'Gamification', 'Offline mode', 'Progress tracking'],
    tags: ['education', 'language', 'learning', 'gamification']
  },
  {
    id: 'minecraft',
    name: 'Minecraft',
    developer: 'Mojang Studios',
    category: 'Games',
    rating: 4.5,
    reviewCount: 1200000,
    price: 6.99,
    isFree: false,
    icon: 'https://images.unsplash.com/photo-1606503153255-59d8d8f7c7c8?w=200&h=200&fit=crop&crop=center',
    screenshots: [
      'https://images.unsplash.com/photo-1606503153255-59d8d8f7c7c8?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&h=600&fit=crop',
    ],
    description: 'Create, explore and survive alone or with friends on mobile devices or Windows 10.',
    longDescription: 'Minecraft is a game about placing blocks and going on adventures. Build anything you can imagine with unlimited resources in Creative mode, or go on grand expeditions in Survival, journeying across mysterious lands and into the depths of your own infinite worlds.',
    version: '1.20.51',
    size: '234 MB',
    ageRating: '7+',
    lastUpdated: '2024-01-16',
    features: ['Creative building', 'Survival mode', 'Multiplayer', 'Cross-platform'],
    tags: ['sandbox', 'building', 'survival', 'multiplayer']
  }
]

export const reviews: Review[] = [
  {
    id: '1',
    appId: 'clash-royale',
    userName: 'GamerPro123',
    userAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
    rating: 5,
    title: 'Amazing game!',
    content: 'This game is absolutely fantastic. The strategy elements combined with real-time battles make it incredibly engaging.',
    date: '2024-01-20',
    helpful: 42
  },
  {
    id: '2',
    appId: 'clash-royale',
    userName: 'StrategyMaster',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face',
    rating: 4,
    title: 'Great but could be better',
    content: 'Love the gameplay but the matchmaking could be improved. Sometimes get matched with much higher level players.',
    date: '2024-01-18',
    helpful: 28
  },
  {
    id: '3',
    appId: 'notion',
    userName: 'ProductivityGuru',
    userAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face',
    rating: 5,
    title: 'Perfect for organization',
    content: 'Notion has completely transformed how I organize my work and personal life. The flexibility is unmatched.',
    date: '2024-01-21',
    helpful: 67
  },
  {
    id: '4',
    appId: 'spotify',
    userName: 'MusicLover99',
    userAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face',
    rating: 5,
    title: 'Best music app',
    content: 'The music discovery features are incredible. I\'ve found so many new artists through the recommendations.',
    date: '2024-01-19',
    helpful: 89
  }
]

export const featuredApps = apps.slice(0, 6)
export const topCharts = apps.sort((a, b) => b.rating - a.rating).slice(0, 10)
export const newReleases = apps.sort((a, b) => new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime()).slice(0, 8)
