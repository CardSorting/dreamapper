'use client'

import { useState } from 'react'
import { Wand2, Download, Heart, Share2, Sparkles, Image as ImageIcon, Loader2 } from 'lucide-react'
import Image from 'next/image'

// Mock data for generated images
const mockGeneratedImages = [
  {
    id: '1',
    prompt: 'A majestic dragon soaring through purple clouds at sunset',
    imageUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=512&h=512&fit=crop&crop=center',
    createdAt: '2 minutes ago',
    likes: 24,
    model: 'SDXL Turbo'
  },
  {
    id: '2',
    prompt: 'Cyberpunk cityscape with neon lights and flying cars',
    imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=512&h=512&fit=crop&crop=center',
    createdAt: '5 minutes ago',
    likes: 18,
    model: 'Stable Diffusion 3'
  },
  {
    id: '3',
    prompt: 'Peaceful zen garden with cherry blossoms and koi pond',
    imageUrl: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=512&h=512&fit=crop&crop=center',
    createdAt: '8 minutes ago',
    likes: 31,
    model: 'Midjourney v6'
  },
  {
    id: '4',
    prompt: 'Abstract geometric patterns in vibrant colors',
    imageUrl: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=512&h=512&fit=crop&crop=center',
    createdAt: '12 minutes ago',
    likes: 15,
    model: 'DALL-E 3'
  }
]

const mockModels = [
  { id: 'sdxl-turbo', name: 'SDXL Turbo', description: 'Fast generation, great quality' },
  { id: 'sd3', name: 'Stable Diffusion 3', description: 'Latest SD model with improved text' },
  { id: 'midjourney-v6', name: 'Midjourney v6', description: 'Artistic and creative results' },
  { id: 'dalle3', name: 'DALL-E 3', description: 'OpenAI\'s most advanced model' }
]

const promptSuggestions = [
  'A magical forest with glowing mushrooms',
  'Steampunk robot in Victorian London',
  'Underwater palace with mermaids',
  'Space station orbiting a distant planet',
  'Medieval castle on a floating island',
  'Futuristic car in a neon-lit tunnel'
]

export default function TextToImageGenerator() {
  const [prompt, setPrompt] = useState('')
  const [selectedModel, setSelectedModel] = useState('sdxl-turbo')
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedImages, setGeneratedImages] = useState(mockGeneratedImages)

  const handleGenerate = async () => {
    if (!prompt.trim()) return

    setIsGenerating(true)

    // Simulate API call delay
    setTimeout(() => {
      const newImage = {
        id: Date.now().toString(),
        prompt: prompt,
        imageUrl: `https://images.unsplash.com/photo-${Math.floor(Math.random() * 1000000)}?w=512&h=512&fit=crop&crop=center`,
        createdAt: 'Just now',
        likes: 0,
        model: mockModels.find(m => m.id === selectedModel)?.name || 'SDXL Turbo'
      }

      setGeneratedImages([newImage, ...generatedImages])
      setIsGenerating(false)
    }, 3000)
  }

  const handleLike = (imageId: string) => {
    setGeneratedImages(images =>
      images.map(img =>
        img.id === imageId ? { ...img, likes: img.likes + 1 } : img
      )
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/10 to-blue-600/10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <div className="flex items-center justify-center mb-6">
              <div className="p-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full">
                <Wand2 className="w-8 h-8 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              AI Text to Image
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent block">
                Generator
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Transform your imagination into stunning visuals with our advanced AI models. 
              Create beautiful artwork, illustrations, and designs from simple text descriptions.
            </p>
          </div>
        </div>
      </div>

      {/* Generator Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8">
          <div className="flex items-center mb-6">
            <Sparkles className="w-6 h-6 text-purple-600 mr-2" />
            <h2 className="text-2xl font-bold text-gray-900">Create Your Image</h2>
          </div>

          {/* Model Selection */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Choose AI Model
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {mockModels.map((model) => (
                <button
                  key={model.id}
                  onClick={() => setSelectedModel(model.id)}
                  className={`p-4 rounded-lg border-2 text-left transition-all ${
                    selectedModel === model.id
                      ? 'border-purple-600 bg-purple-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="font-medium text-gray-900">{model.name}</div>
                  <div className="text-sm text-gray-500">{model.description}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Prompt Input */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Describe your image
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe what you want to create... Be creative and detailed!"
              className="w-full h-32 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
            />
            
            {/* Prompt Suggestions */}
            <div className="mt-3">
              <div className="text-sm text-gray-500 mb-2">Try these prompts:</div>
              <div className="flex flex-wrap gap-2">
                {promptSuggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => setPrompt(suggestion)}
                    className="text-sm px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-full text-gray-700 transition-colors"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Generate Button */}
          <button
            onClick={handleGenerate}
            disabled={!prompt.trim() || isGenerating}
            className={`w-full py-4 px-6 rounded-lg font-medium text-white transition-all flex items-center justify-center space-x-2 ${
              !prompt.trim() || isGenerating
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 transform hover:scale-[1.02]'
            }`}
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Generating your masterpiece...</span>
              </>
            ) : (
              <>
                <Wand2 className="w-5 h-5" />
                <span>Generate Image</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Generated Images Gallery */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Recent Creations</h2>
            <p className="text-gray-600">Explore the latest AI-generated artwork</p>
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <ImageIcon className="w-4 h-4" />
            <span>{generatedImages.length} images</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {generatedImages.map((image) => (
            <div key={image.id} className="bg-white rounded-xl shadow-lg overflow-hidden group hover:shadow-xl transition-all duration-300">
              <div className="relative aspect-square">
                <Image
                  src={image.imageUrl}
                  alt={image.prompt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex space-x-2">
                    <button className="p-2 bg-white/90 rounded-full hover:bg-white transition-colors">
                      <Download className="w-4 h-4 text-gray-700" />
                    </button>
                    <button className="p-2 bg-white/90 rounded-full hover:bg-white transition-colors">
                      <Share2 className="w-4 h-4 text-gray-700" />
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="p-4">
                <p className="text-sm text-gray-800 line-clamp-2 mb-3">
                  {image.prompt}
                </p>
                
                <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                  <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded-full">
                    {image.model}
                  </span>
                  <span>{image.createdAt}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <button
                    onClick={() => handleLike(image.id)}
                    className="flex items-center space-x-1 text-gray-500 hover:text-red-500 transition-colors"
                  >
                    <Heart className="w-4 h-4" />
                    <span className="text-sm">{image.likes}</span>
                  </button>
                  
                  <button className="text-sm text-purple-600 hover:text-purple-700 font-medium">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
