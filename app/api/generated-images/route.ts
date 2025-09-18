import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/db'
import { generatedImages } from '@/db/schema'
import { getCurrentSession } from '@/lib/session'
import { desc, eq, and } from 'drizzle-orm'

// GET /api/generated-images - Get user's generated images
export async function GET(request: NextRequest) {
  try {
    console.log('Fetching generated images...')
    let session = await getCurrentSession()
    
    if (!session) {
      console.log('No session found, initializing local session...')
      // For local deployment, automatically create session
      const { initializeLocalSession, setSessionCookie } = await import('@/lib/session')
      try {
        session = await initializeLocalSession()
        console.log('Local session created:', { userId: session.userId, sessionId: session.id })
        
        // Set the session cookie in the response
        const response = NextResponse.json({ images: [] })
        setSessionCookie(response, session.id)
        return response
      } catch (sessionError) {
        console.error('Failed to initialize local session:', sessionError)
        return NextResponse.json({ error: 'Failed to initialize session' }, { status: 500 })
      }
    }

    console.log('Session found:', { userId: session.userId, sessionId: session.id })

    const images = await db
      .select()
      .from(generatedImages)
      .where(eq(generatedImages.userId, session.userId))
      .orderBy(desc(generatedImages.createdAt))

    console.log(`Found ${images.length} images for user ${session.userId}`)
    return NextResponse.json({ images })
  } catch (error) {
    console.error('Error fetching generated images:', error)
    return NextResponse.json(
      { error: `Failed to fetch images: ${error instanceof Error ? error.message : 'Unknown error'}` },
      { status: 500 }
    )
  }
}

// POST /api/generated-images - Create a new generated image
export async function POST(request: NextRequest) {
  try {
    let session = await getCurrentSession()
    
    if (!session) {
      console.log('No session found for POST, initializing local session...')
      // For local deployment, automatically create session
      const { initializeLocalSession, setSessionCookie } = await import('@/lib/session')
      try {
        session = await initializeLocalSession()
        console.log('Local session created for POST:', { userId: session.userId, sessionId: session.id })
      } catch (sessionError) {
        console.error('Failed to initialize local session for POST:', sessionError)
        return NextResponse.json({ error: 'Failed to initialize session' }, { status: 500 })
      }
    }

    const body = await request.json()
    const {
      prompt,
      negativePrompt,
      imageUrl,
      imageBase64,
      model,
      width = 512,
      height = 512,
      samplingMethod = 'Euler a',
      samplingSteps = 20,
      cfgScale = 7,
      seed,
      isPublic = true
    } = body

    if (!prompt || (!imageUrl && !imageBase64) || !model) {
      return NextResponse.json(
        { error: 'Missing required fields: prompt, (imageUrl or imageBase64), model' },
        { status: 400 }
      )
    }

    // Import the image storage utility
    const { saveGeneratedImage, saveGeneratedImageFromBase64 } = await import('@/lib/imageStorage')
    
    let imagePath: string
    let filename: string

    try {
      // Save the image to public directory
      if (imageBase64) {
        const result = await saveGeneratedImageFromBase64(imageBase64, prompt, session.userId)
        imagePath = result.imagePath
        filename = result.filename
      } else if (imageUrl) {
        const result = await saveGeneratedImage(imageUrl, prompt, session.userId)
        imagePath = result.imagePath
        filename = result.filename
      } else {
        throw new Error('No image data provided')
      }
    } catch (imageError) {
      console.error('Error saving image:', imageError)
      return NextResponse.json(
        { error: 'Failed to save image file' },
        { status: 500 }
      )
    }

    const imageId = crypto.randomUUID()
    
    const newImage = await db.insert(generatedImages).values({
      id: imageId,
      userId: session.userId,
      prompt,
      negativePrompt,
      imagePath,
      filename,
      model,
      width,
      height,
      samplingMethod,
      samplingSteps,
      cfgScale,
      seed,
      isPublic,
    }).returning()

    const response = NextResponse.json({ image: newImage[0] }, { status: 201 })
    
    // Set the session cookie
    const { setSessionCookie } = await import('@/lib/session')
    setSessionCookie(response, session.id)
    
    return response
  } catch (error) {
    console.error('Error creating generated image:', error)
    return NextResponse.json(
      { error: 'Failed to create image' },
      { status: 500 }
    )
  }
}
