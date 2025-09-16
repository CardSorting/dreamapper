# DreamBees Apps - App Store Boilerplate

A modern, responsive app store built with Next.js, React, and TypeScript, inspired by Apple's App Store design.

## Features

- 🏠 **Homepage** with hero section, featured apps, categories, and top charts
- 📱 **App Detail Pages** with screenshots, reviews, and download buttons
- 🗂️ **Category Browsing** with organized app listings
- 🔍 **Search Functionality** (ready for implementation)
- 📊 **Top Charts** and **New Releases** sections
- 🎨 **Modern UI** with Tailwind CSS and responsive design
- ⚡ **Fast Performance** with Next.js 14 and App Router
- 📱 **Mobile-First** responsive design

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Database**: PostgreSQL with Drizzle ORM
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Images**: Next.js Image Optimization

## Getting Started

### Prerequisites

- Node.js 18+ 
- PostgreSQL 12+
- npm or yarn

### Setup

1. **Install PostgreSQL**:
   - **macOS**: `brew install postgresql`
   - **Ubuntu**: `sudo apt install postgresql postgresql-contrib`
   - **Windows**: Download from [postgresql.org](https://www.postgresql.org/download/)

2. **Create a database**:
   ```bash
   createdb appstore_db
   ```

3. **Install dependencies**:
   ```bash
   npm install
   ```

4. **Set up environment variables**:
   Create a `.env.local` file in the root directory:
   ```bash
   DATABASE_URL="postgresql://username:password@localhost:5432/appstore_db"
   ```
   
   Replace `username` and `password` with your PostgreSQL credentials.

5. **Run database migrations**:
   ```bash
   npm run db:generate
   npm run db:migrate
   ```

6. **Seed the database** (optional):
   ```bash
   npm run db:seed
   ```

7. **Run the development server**:
   ```bash
   npm run dev
   ```

8. **Open your browser** and navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── app/[id]/          # Dynamic app detail pages
│   ├── categories/        # Category pages
│   ├── featured/          # Featured apps page
│   ├── top-charts/        # Top charts page
│   └── new-releases/      # New releases page
├── components/            # Reusable React components
│   ├── Header.tsx         # Navigation header
│   ├── Footer.tsx         # Site footer
│   ├── AppCard.tsx        # App listing card
│   ├── CategoryCard.tsx   # Category card
│   └── HeroSection.tsx    # Homepage hero
├── lib/                   # Utilities and data
│   └── mockData.ts        # Sample app data
└── public/                # Static assets
```

## Available Pages

- **Home** (`/`) - Main landing page with featured content
- **Categories** (`/categories`) - Browse all app categories
- **Category Detail** (`/categories/[id]`) - Apps in specific category
- **App Detail** (`/app/[id]`) - Individual app pages
- **Featured** (`/featured`) - Handpicked featured apps
- **Top Charts** (`/top-charts`) - Most popular apps
- **New Releases** (`/new-releases`) - Recently added apps

## Customization

### Adding New Apps

Edit `lib/mockData.ts` to add new apps to the store:

```typescript
{
  id: 'your-app-id',
  name: 'Your App Name',
  developer: 'Developer Name',
  category: 'Category',
  rating: 4.5,
  reviewCount: 1000,
  price: 0, // 0 for free apps
  isFree: true,
  icon: 'https://example.com/icon.jpg',
  screenshots: ['https://example.com/screenshot1.jpg'],
  description: 'Short description',
  longDescription: 'Detailed description',
  // ... other properties
}
```

### Styling

The app uses Tailwind CSS with custom color schemes defined in `tailwind.config.js`. You can customize:

- Primary colors (currently blue theme)
- Secondary colors (gray theme)
- Typography (Inter font)
- Component styles in `app/globals.css`

### Adding New Categories

Add new categories to the `categories` array in `lib/mockData.ts`:

```typescript
{
  id: 'category-id',
  name: 'Category Name',
  icon: '🎮', // Emoji or icon
  appCount: 100,
  featuredApps: ['app-id-1', 'app-id-2']
}
```

## Future Enhancements

- [ ] Search functionality with filters
- [ ] User authentication and profiles
- [ ] Wishlist and favorites
- [ ] App reviews and ratings system
- [ ] Developer dashboard
- [ ] Payment integration
- [ ] Admin panel
- [ ] API integration
- [ ] Progressive Web App (PWA) features

## Deployment

The app is ready to deploy to any platform that supports Next.js:

- **Vercel** (recommended): `vercel deploy`
- **Netlify**: Connect your GitHub repository
- **Railway**: Deploy with one click
- **Docker**: Use the included Dockerfile

## License

This project is open source and available under the [MIT License](LICENSE).

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
