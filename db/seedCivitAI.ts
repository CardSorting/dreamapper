import { db } from './index'
import { aiModels, categories } from './schema'
import { civitaiService, convertCivitAIModelToApp } from '../lib/civitai'
import { eq } from 'drizzle-orm'

// AI model categories for the app store
const AI_CATEGORIES = [
  {
    id: 'ai-models',
    name: 'AI Models',
    icon: '🤖',
    appCount: 0,
    featuredApps: []
  },
  {
    id: 'style-transfer',
    name: 'Style Transfer',
    icon: '🎨',
    appCount: 0,
    featuredApps: []
  },
  {
    id: 'text-effects',
    name: 'Text Effects',
    icon: '✨',
    appCount: 0,
    featuredApps: []
  },
  {
    id: 'image-control',
    name: 'Image Control',
    icon: '🎯',
    appCount: 0,
    featuredApps: []
  },
  {
    id: 'animation',
    name: 'Animation',
    icon: '🎬',
    appCount: 0,
    featuredApps: []
  }
]

async function seedCivitAIModels() {
  console.log('🚀 Starting CivitAI models seeding...')

  try {
    // First, create AI model categories
    console.log('📦 Creating AI model categories...')
    for (const category of AI_CATEGORIES) {
      const existing = await db.select().from(categories).where(eq(categories.id, category.id)).limit(1)
      if (existing.length === 0) {
        await db.insert(categories).values({
          ...category,
          featuredApps: JSON.stringify(category.featuredApps),
          createdAt: new Date(),
          updatedAt: new Date()
        })
        console.log(`✅ Created category: ${category.name}`)
      } else {
        console.log(`⏭️  Category already exists: ${category.name}`)
      }
    }

    // Fetch popular models from different types
    const modelTypes = ['Checkpoint', 'LORA']
    const allModels = []

    console.log('🔍 Fetching models from CivitAI...')
    
    for (const modelType of modelTypes) {
      try {
        console.log(`  📥 Fetching ${modelType} models...`)
        const response = await civitaiService.getModelsByType(modelType, 15)
        
        if (response.items && response.items.length > 0) {
          allModels.push(...response.items)
          console.log(`    ✅ Fetched ${response.items.length} ${modelType} models`)
        } else {
          console.log(`    ⚠️  No ${modelType} models found`)
        }

        // Add delay to avoid rate limiting
        await new Promise(resolve => setTimeout(resolve, 1000))
      } catch (error) {
        console.error(`    ❌ Error fetching ${modelType} models:`, error)
      }
    }

    // Also fetch some popular models regardless of type
    try {
      console.log('  📥 Fetching popular models...')
      const popularResponse = await civitaiService.getPopularModels(30)
      if (popularResponse.items && popularResponse.items.length > 0) {
        allModels.push(...popularResponse.items)
        console.log(`    ✅ Fetched ${popularResponse.items.length} popular models`)
      }
    } catch (error) {
      console.error('    ❌ Error fetching popular models:', error)
    }

    // Remove duplicates based on model ID
    const uniqueModels = allModels.filter((model, index, self) => 
      index === self.findIndex(m => m.id === model.id)
    )

    console.log(`📊 Total unique models to process: ${uniqueModels.length}`)

    // Convert and insert models
    let insertedCount = 0
    let skippedCount = 0
    let errorCount = 0

    for (const model of uniqueModels) {
      try {
        // Check if model already exists
        const existingModel = await db.select().from(aiModels)
          .where(eq(aiModels.id, model.id.toString()))
          .limit(1)

        // Convert CivitAI model to AI model format
        const modelData = convertCivitAIModelToApp(model)

        if (existingModel.length > 0) {
          // Update existing model
          await db.update(aiModels)
            .set({
              name: modelData.name,
              creator: modelData.creator,
              description: modelData.description,
              longDescription: modelData.longDescription,
              version: modelData.version,
              trainedWords: modelData.trainedWords,
              tags: modelData.tags,
              images: modelData.images,
              updatedAt: new Date()
            })
            .where(eq(aiModels.id, model.id.toString()))
          
          console.log(`  🔄 Updated: ${model.name} (${model.type})`)
          insertedCount++
        } else {
          // Insert new model
          await db.insert(aiModels).values(modelData)
          insertedCount++
          console.log(`  ✅ Inserted: ${model.name} (${model.type})`)
        }

        // Add small delay to avoid overwhelming the database
        if (insertedCount % 10 === 0) {
          console.log(`    📊 Progress: ${insertedCount} inserted, ${skippedCount} skipped`)
          await new Promise(resolve => setTimeout(resolve, 100))
        }

      } catch (error) {
        errorCount++
        console.error(`  ❌ Error inserting model ${model.name}:`, error)
      }
    }

    // Update category counts
    console.log('🔄 Updating category counts...')
    for (const category of AI_CATEGORIES) {
      const count = await db.select().from(aiModels)
        .where(eq(aiModels.category, category.name))
      
      const appCount = count.length
      
      // Get featured models (top 3 by download count in each category)
      const featuredModels = await db.select().from(aiModels)
        .where(eq(aiModels.category, category.name))
        .orderBy(aiModels.downloadCount)
        .limit(3)
      
      const featuredAppIds = featuredModels.map(model => model.id)

      await db.update(categories)
        .set({
          appCount,
          featuredApps: JSON.stringify(featuredAppIds),
          updatedAt: new Date()
        })
        .where(eq(categories.id, category.id))

      console.log(`  ✅ Updated ${category.name}: ${appCount} apps, ${featuredAppIds.length} featured`)
    }

    console.log('\n🎉 CivitAI seeding completed!')
    console.log(`📊 Final stats:`)
    console.log(`   ✅ Models inserted: ${insertedCount}`)
    console.log(`   ⏭️  Models skipped: ${skippedCount}`)
    console.log(`   ❌ Errors: ${errorCount}`)
    console.log(`   📦 Categories created: ${AI_CATEGORIES.length}`)

  } catch (error) {
    console.error('💥 Fatal error during seeding:', error)
    throw error
  }
}

async function main() {
  try {
    await seedCivitAIModels()
    process.exit(0)
  } catch (error) {
    console.error('💥 Seeding failed:', error)
    process.exit(1)
  }
}

// Run if this file is executed directly
if (require.main === module) {
  main()
}

export { seedCivitAIModels }
