import fs from 'fs'
import path from 'path'
import crypto from 'crypto'

// Directory for generated images
const GENERATED_IMAGES_DIR = path.join(process.cwd(), 'public', 'generated-images')

// Ensure generated images directory exists
if (!fs.existsSync(GENERATED_IMAGES_DIR)) {
  fs.mkdirSync(GENERATED_IMAGES_DIR, { recursive: true })
}

// Generate a unique filename for a generated image
function generateImageFilename(prompt: string, userId: string): string {
  const timestamp = Date.now()
  const hash = crypto.createHash('md5').update(`${userId}-${prompt}-${timestamp}`).digest('hex').substring(0, 8)
  return `generated_${timestamp}_${hash}.png`
}

// Save image from URL to public directory
export async function saveGeneratedImage(imageUrl: string, prompt: string, userId: string): Promise<{ imagePath: string; filename: string }> {
  try {
    // Download the image
    console.log(`Downloading image from: ${imageUrl}`)
    const response = await fetch(imageUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; DreamApps/1.0)',
        'Accept': 'image/*,*/*;q=0.8',
      },
      signal: AbortSignal.timeout(30000) // 30 seconds timeout
    })

    if (!response.ok) {
      throw new Error(`Failed to download image: ${response.status} ${response.statusText}`)
    }

    const contentType = response.headers.get('content-type')
    if (!contentType || !contentType.startsWith('image/')) {
      throw new Error(`Response is not an image: ${contentType}`)
    }

    // Generate filename and paths
    const filename = generateImageFilename(prompt, userId)
    const filepath = path.join(GENERATED_IMAGES_DIR, filename)
    const publicPath = `/generated-images/${filename}`

    // Save the image file
    const buffer = await response.arrayBuffer()
    fs.writeFileSync(filepath, Buffer.from(buffer))
    
    console.log(`Image saved successfully: ${filename}`)
    
    return {
      imagePath: publicPath,
      filename: filename
    }
  } catch (error) {
    console.error(`Error saving generated image:`, error)
    throw error
  }
}

// Save image from base64 data
export async function saveGeneratedImageFromBase64(base64Data: string, prompt: string, userId: string): Promise<{ imagePath: string; filename: string }> {
  try {
    // Remove data URL prefix if present
    const base64Image = base64Data.replace(/^data:image\/[a-z]+;base64,/, '')
    
    // Generate filename and paths
    const filename = generateImageFilename(prompt, userId)
    const filepath = path.join(GENERATED_IMAGES_DIR, filename)
    const publicPath = `/generated-images/${filename}`

    // Save the image file
    const buffer = Buffer.from(base64Image, 'base64')
    fs.writeFileSync(filepath, buffer)
    
    console.log(`Image saved successfully from base64: ${filename}`)
    
    return {
      imagePath: publicPath,
      filename: filename
    }
  } catch (error) {
    console.error(`Error saving generated image from base64:`, error)
    throw error
  }
}

// Delete a generated image file
export function deleteGeneratedImage(filename: string): boolean {
  try {
    const filepath = path.join(GENERATED_IMAGES_DIR, filename)
    if (fs.existsSync(filepath)) {
      fs.unlinkSync(filepath)
      console.log(`Image deleted successfully: ${filename}`)
      return true
    }
    return false
  } catch (error) {
    console.error(`Error deleting generated image:`, error)
    return false
  }
}

// Check if image file exists
export function imageFileExists(filename: string): boolean {
  const filepath = path.join(GENERATED_IMAGES_DIR, filename)
  return fs.existsSync(filepath)
}

// Get full file path for a generated image
export function getImageFilePath(filename: string): string {
  return path.join(GENERATED_IMAGES_DIR, filename)
}

// Clean up old generated image files (optional utility)
export function cleanupOldGeneratedImages(maxAgeMs: number = 30 * 24 * 60 * 60 * 1000): void {
  try {
    const files = fs.readdirSync(GENERATED_IMAGES_DIR)
    const now = Date.now()

    files.forEach(file => {
      const filepath = path.join(GENERATED_IMAGES_DIR, file)
      const stats = fs.statSync(filepath)
      
      if (now - stats.mtime.getTime() > maxAgeMs) {
        fs.unlinkSync(filepath)
        console.log(`Cleaned up old generated image: ${file}`)
      }
    })
  } catch (error) {
    console.error('Error cleaning up old generated images:', error)
  }
}

// Get image stats
export function getImageStats(): { totalImages: number; totalSize: number } {
  try {
    const files = fs.readdirSync(GENERATED_IMAGES_DIR)
    let totalSize = 0
    
    files.forEach(file => {
      const filepath = path.join(GENERATED_IMAGES_DIR, file)
      const stats = fs.statSync(filepath)
      totalSize += stats.size
    })

    return {
      totalImages: files.length,
      totalSize
    }
  } catch (error) {
    console.error('Error getting image stats:', error)
    return { totalImages: 0, totalSize: 0 }
  }
}
