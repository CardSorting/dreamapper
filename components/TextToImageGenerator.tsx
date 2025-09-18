'use client'

import { useState } from 'react'
import { Wand2, Download, Heart, Share2, Sparkles, Image as ImageIcon, Loader2, Plus, Settings, ChevronDown } from 'lucide-react'
import Image from 'next/image'

// Mock data for generated images
const mockGeneratedImages = [
  {
    id: '1',
    prompt: 'masterpiece, best quality, A majestic dragon soaring through purple clouds at sunset',
    negativePrompt: 'blurry, low quality, deformed',
    imageUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=512&h=512&fit=crop&crop=center',
    createdAt: '2 minutes ago',
    likes: 24,
    model: 'Illustrious'
  },
  {
    id: '2',
    prompt: 'masterpiece, best quality, Cyberpunk cityscape with neon lights and flying cars',
    negativePrompt: 'ugly, poorly drawn, bad anatomy',
    imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=512&h=512&fit=crop&crop=center',
    createdAt: '5 minutes ago',
    likes: 18,
    model: 'Juicy Majic 🍸 Illustrious - V4'
  },
  {
    id: '3',
    prompt: 'masterpiece, best quality, Peaceful zen garden with cherry blossoms and koi pond',
    negativePrompt: 'dark, gloomy, dead plants',
    imageUrl: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=512&h=512&fit=crop&crop=center',
    createdAt: '8 minutes ago',
    likes: 31,
    model: 'Illustrious'
  },
  {
    id: '4',
    prompt: 'masterpiece, best quality, Abstract geometric patterns in vibrant colors',
    negativePrompt: 'monochrome, dull colors, simple',
    imageUrl: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=512&h=512&fit=crop&crop=center',
    createdAt: '12 minutes ago',
    likes: 15,
    model: 'Juicy Majic 🍸 Illustrious - V4'
  }
]

const models = [
  { id: 'illustrious', name: 'Basic Model - Illustrious', description: 'High-quality anime-style generations' },
  { id: 'juicy-majic', name: 'Juicy Majic 🍸 Illustrious - V4', description: 'Enhanced model with vibrant colors' }
]

const triggerWords = [
  'masterpiece',
  'best quality'
]

const aspectRatios = [
  { label: '1:1 Square', value: '1:1', width: 512, height: 512 },
  { label: '4:3 Landscape', value: '4:3', width: 683, height: 512 },
  { label: '3:4 Portrait', value: '3:4', width: 512, height: 683 },
  { label: '16:9 Wide', value: '16:9', width: 910, height: 512 },
  { label: '9:16 Tall', value: '9:16', width: 512, height: 910 }
]

const samplingMethods = [
  'Euler a',
  'Euler',
  'DPM++ 2M',
  'DPM++ SDE',
  'DDIM',
  'LMS'
]

export default function TextToImageGenerator() {
  const [prompt, setPrompt] = useState('')
  const [negativePrompt, setNegativePrompt] = useState('')
  const [selectedModel, setSelectedModel] = useState('illustrious')
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedImages, setGeneratedImages] = useState(mockGeneratedImages)
  const [selectedAspectRatio, setSelectedAspectRatio] = useState(aspectRatios[0]!)
  const [width, setWidth] = useState(512)
  const [height, setHeight] = useState(512)
  const [samplingMethod, setSamplingMethod] = useState('Euler a')
  const [samplingSteps, setSamplingSteps] = useState(20)
  const [cfgScale, setCfgScale] = useState(7)
  const [seed, setSeed] = useState('')
  const [showAdvanced, setShowAdvanced] = useState(false)

  const addTriggerWords = () => {
    const wordsToAdd = triggerWords.join(', ')
    if (prompt.trim()) {
      setPrompt(`${wordsToAdd}, ${prompt}`)
    } else {
      setPrompt(wordsToAdd)
    }
  }

  const handleAspectRatioChange = (ratio: typeof aspectRatios[0]) => {
    setSelectedAspectRatio(ratio)
    setWidth(ratio.width)
    setHeight(ratio.height)
  }

  const handleGenerate = async () => {
    if (!prompt.trim()) return

    setIsGenerating(true)

    try {
      // Simulate image generation with a random Unsplash image
      const imageUrl = `https://images.unsplash.com/photo-${Math.floor(Math.random() * 1000000)}?w=${width}&h=${height}&fit=crop&crop=center`
      
      // Save the generated image to our system
      const response = await fetch('/api/generated-images', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt,
          negativePrompt,
          imageUrl,
          model: models.find(m => m.id === selectedModel)?.name || 'Illustrious',
          width,
          height,
          samplingMethod,
          samplingSteps,
          cfgScale,
          seed: seed || undefined,
          isPublic: true
        })
      })

      if (!response.ok) {
        throw new Error('Failed to save generated image')
      }

      const data = await response.json()
      const savedImage = data.image

      // Create display image object
      const newImage = {
        id: savedImage.id,
        prompt: savedImage.prompt,
        negativePrompt: savedImage.negativePrompt,
        imageUrl: savedImage.imagePath, // Use the local path
        createdAt: 'Just now',
        likes: savedImage.likes,
        model: savedImage.model
      }

      setGeneratedImages([newImage, ...generatedImages])
    } catch (error) {
      console.error('Error generating image:', error)
      // Fallback to mock image if API fails
      const newImage = {
        id: Date.now().toString(),
        prompt: prompt,
        negativePrompt: negativePrompt,
        imageUrl: `https://images.unsplash.com/photo-${Math.floor(Math.random() * 1000000)}?w=${width}&h=${height}&fit=crop&crop=center`,
        createdAt: 'Just now',
        likes: 0,
        model: models.find(m => m.id === selectedModel)?.name || 'Illustrious'
      }
      setGeneratedImages([newImage, ...generatedImages])
    } finally {
      setIsGenerating(false)
    }
  }

  const handleLike = (imageId: string) => {
    setGeneratedImages(images =>
      images.map(img =>
        img.id === imageId ? { ...img, likes: img.likes + 1 } : img
      )
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        {/* Sidebar */}
        <div className="w-80 bg-white border-r border-gray-200 min-h-screen overflow-y-auto">
          <div className="p-6">
            <div className="flex items-center mb-6">
              <Wand2 className="w-6 h-6 text-purple-600 mr-2" />
              <h1 className="text-xl font-bold text-gray-900">AI Generator</h1>
            </div>

            {/* Models Section */}
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-gray-700 mb-3">Models</h3>
              <div className="space-y-2">
                {models.map((model) => (
                  <button
                    key={model.id}
                    onClick={() => setSelectedModel(model.id)}
                    className={`w-full p-3 text-left rounded-lg border transition-all ${
                      selectedModel === model.id
                        ? 'border-purple-500 bg-purple-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="font-medium text-gray-900 text-sm">{model.name}</div>
                    <div className="text-xs text-gray-500">{model.description}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Trigger Words Section */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-gray-700">Trigger Words</h3>
                <button
                  onClick={addTriggerWords}
                  className="text-xs px-2 py-1 bg-purple-100 text-purple-700 rounded hover:bg-purple-200 transition-colors"
                >
                  Add All
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {triggerWords.map((word, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                  >
                    {word}
                  </span>
                ))}
              </div>
            </div>

            {/* Add LoRA Section */}
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-gray-700 mb-3">Add LoRA</h3>
              <button className="w-full p-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-gray-400 transition-colors flex items-center justify-center">
                <Plus className="w-4 h-4 mr-2" />
                <span className="text-sm">Automatic</span>
              </button>
            </div>

            {/* Settings Section */}
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-gray-700 mb-3">Settings</h3>
              
              {/* Aspect Ratio */}
              <div className="mb-4">
                <label className="block text-xs font-medium text-gray-600 mb-2">Aspect Ratio</label>
                <select
                  value={selectedAspectRatio.value}
                  onChange={(e) => {
                    const ratio = aspectRatios.find(r => r.value === e.target.value)
                    if (ratio) handleAspectRatioChange(ratio)
                  }}
                  className="w-full p-2 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  {aspectRatios.map((ratio) => (
                    <option key={ratio.value} value={ratio.value}>
                      {ratio.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Width and Height */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-2">Width</label>
                  <input
                    type="number"
                    value={width}
                    onChange={(e) => setWidth(Number(e.target.value))}
                    className="w-full p-2 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-2">Height</label>
                  <input
                    type="number"
                    value={height}
                    onChange={(e) => setHeight(Number(e.target.value))}
                    className="w-full p-2 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Sampling Method */}
              <div className="mb-4">
                <label className="block text-xs font-medium text-gray-600 mb-2">Sampling Method</label>
                <select
                  value={samplingMethod}
                  onChange={(e) => setSamplingMethod(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  {samplingMethods.map((method) => (
                    <option key={method} value={method}>
                      {method}
                    </option>
                  ))}
                </select>
              </div>

              {/* Advanced Toggle */}
              <button
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="flex items-center justify-between w-full p-2 text-sm text-gray-700 hover:bg-gray-50 rounded"
              >
                <span className="flex items-center">
                  <Settings className="w-4 h-4 mr-2" />
                  Advanced
                </span>
                <ChevronDown className={`w-4 h-4 transition-transform ${showAdvanced ? 'rotate-180' : ''}`} />
              </button>

              {/* Advanced Settings */}
              {showAdvanced && (
                <div className="mt-4 space-y-4 pl-6 border-l-2 border-gray-200">
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-2">Sampling Steps</label>
                    <input
                      type="range"
                      min="1"
                      max="50"
                      value={samplingSteps}
                      onChange={(e) => setSamplingSteps(Number(e.target.value))}
                      className="w-full"
                    />
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>1</span>
                      <span>{samplingSteps}</span>
                      <span>50</span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-2">CFG Scale</label>
                    <input
                      type="range"
                      min="1"
                      max="20"
                      step="0.5"
                      value={cfgScale}
                      onChange={(e) => setCfgScale(Number(e.target.value))}
                      className="w-full"
                    />
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>1</span>
                      <span>{cfgScale}</span>
                      <span>20</span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-2">Seed</label>
                    <input
                      type="text"
                      value={seed}
                      onChange={(e) => setSeed(e.target.value)}
                      placeholder="Empty for random"
                      className="w-full p-2 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-6">
          {/* Prompt Section */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Prompt
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe what you want to create... Be creative and detailed!"
              className="w-full h-32 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
            />
          </div>

          {/* Negative Prompt Section */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Negative Prompt
            </label>
            <textarea
              value={negativePrompt}
              onChange={(e) => setNegativePrompt(e.target.value)}
              placeholder="Describe what you want to avoid... (e.g., blurry, low quality, deformed, etc.)"
              className="w-full h-24 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
            />
          </div>

          {/* Generate Button */}
          <button
            onClick={handleGenerate}
            disabled={!prompt.trim() || isGenerating}
            className={`w-full py-4 px-6 rounded-lg font-medium text-white transition-all flex items-center justify-center space-x-2 mb-8 ${
              !prompt.trim() || isGenerating
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700'
            }`}
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Generating...</span>
              </>
            ) : (
              <>
                <Wand2 className="w-5 h-5" />
                <span>Generate</span>
              </>
            )}
          </button>

          {/* Generated Images Gallery */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-1">Generated Images</h2>
                <p className="text-gray-600">Your AI-generated artwork</p>
              </div>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2 text-sm text-gray-500">
                  <ImageIcon className="w-4 h-4" />
                  <span>{generatedImages.length} images</span>
                </div>
                <a
                  href="/gallery"
                  className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm font-medium flex items-center space-x-2"
                >
                  <ImageIcon className="w-4 h-4" />
                  <span>View Gallery</span>
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
      </div>
    </div>
  )
}
