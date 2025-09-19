'use client'

import { useState, useEffect } from 'react'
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
    model: 'GalMix SD1.5'
  },
  {
    id: '2',
    prompt: 'masterpiece, best quality, Cyberpunk cityscape with neon lights and flying cars',
    negativePrompt: 'ugly, poorly drawn, bad anatomy',
    imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=512&h=512&fit=crop&crop=center',
    createdAt: '5 minutes ago',
    likes: 18,
    model: 'GalMix SD1.5'
  },
  {
    id: '3',
    prompt: 'masterpiece, best quality, Peaceful zen garden with cherry blossoms and koi pond',
    negativePrompt: 'dark, gloomy, dead plants',
    imageUrl: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=512&h=512&fit=crop&crop=center',
    createdAt: '8 minutes ago',
    likes: 31,
    model: 'GalMix SD1.5'
  },
  {
    id: '4',
    prompt: 'masterpiece, best quality, Abstract geometric patterns in vibrant colors',
    negativePrompt: 'monochrome, dull colors, simple',
    imageUrl: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=512&h=512&fit=crop&crop=center',
    createdAt: '12 minutes ago',
    likes: 15,
    model: 'GalMix SD1.5'
  }
]

interface Model {
  id: string
  name: string
  description: string
  size_gb?: number
}

const defaultModels = [
  { id: 'galmix', name: 'GalMix', description: 'Optimized Stable Diffusion model with fast streaming' },
  { id: 'GALDoll', name: 'GAL Doll', description: 'Specialized model for character generation' },
  { id: 'galdream', name: 'GAL Dream', description: 'Artistic style model for dreamy imagery' },
  { id: 'GALFreak', name: 'GAL Freak', description: 'Unique style model for creative generation' }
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
  const [selectedModel, setSelectedModel] = useState('galmix')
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
  const [availableModels, setAvailableModels] = useState<Model[]>(defaultModels)
  const [isLoadingModels, setIsLoadingModels] = useState(true)

  // Fetch available models from API
  useEffect(() => {
    const fetchModels = async () => {
      try {
        const response = await fetch('/api/generate-image')
        if (response.ok) {
          const data = await response.json()
          if (data.availableModels && Object.keys(data.availableModels).length > 0) {
            const models: Model[] = Object.entries(data.availableModels).map(([key, model]: [string, any]) => ({
              id: key,
              name: model.name,
              description: `Size: ${model.size_gb.toFixed(2)}GB`,
              size_gb: model.size_gb
            }))
            setAvailableModels(models)
            // Set first model as selected if current selection doesn't exist
            if (!models.find(m => m.id === selectedModel)) {
              setSelectedModel(models[0]?.id || 'galmix')
            }
          }
        }
      } catch (error) {
        console.error('Failed to fetch available models:', error)
        // Keep default models on error
      } finally {
        setIsLoadingModels(false)
      }
    }

    fetchModels()
  }, [selectedModel])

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
      // Generate image using the queue system
      const response = await fetch('/api/generate-image', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt,
          negativePrompt,
          model: selectedModel, // Pass the model ID directly for hot switching
          width,
          height,
          samplingMethod,
          samplingSteps,
          cfgScale,
          seed: seed || undefined,
          isPublic: true,
          useQueue: true, // Use the queue system
          priority: 2 // Normal priority
        })
      })

      if (!response.ok) {
        throw new Error('Failed to generate image')
      }

      const data = await response.json()

      if (data.jobId) {
        // Job was queued, start polling for completion
        console.log(`Job ${data.jobId} queued, polling for completion...`)
        pollJobStatus(data.jobId)
      } else if (data.image) {
        // Direct generation (fallback)
        const savedImage = data.image
        const newImage = {
          id: savedImage.id,
          prompt: savedImage.prompt,
          negativePrompt: savedImage.negativePrompt,
          imageUrl: savedImage.imagePath,
          createdAt: 'Just now',
          likes: savedImage.likes || 0,
          model: savedImage.model
        }
        setGeneratedImages([newImage, ...generatedImages])
        setIsGenerating(false)
      }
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
        model: availableModels.find(m => m.id === selectedModel)?.name || selectedModel
      }
      setGeneratedImages([newImage, ...generatedImages])
      setIsGenerating(false)
    }
  }

  const pollJobStatus = async (jobId: string) => {
    try {
      const response = await fetch(`/api/jobs/${jobId}`)
      if (!response.ok) {
        throw new Error('Failed to check job status')
      }

      const job = await response.json()
      
      if (job.status === 'completed' && job.result?.success) {
        // Job completed successfully
        const newImage = {
          id: job.jobId,
          prompt: job.params.prompt,
          negativePrompt: job.params.negativePrompt,
          imageUrl: job.result.imagePath,
          createdAt: 'Just now',
          likes: 0,
          model: job.params.model
        }
        setGeneratedImages([newImage, ...generatedImages])
        setIsGenerating(false)
        console.log(`Job ${jobId} completed successfully`)
      } else if (job.status === 'failed') {
        // Job failed
        console.error(`Job ${jobId} failed:`, job.result?.error)
        setIsGenerating(false)
        // Could show an error message to user here
      } else if (job.status === 'cancelled') {
        // Job was cancelled
        console.log(`Job ${jobId} was cancelled`)
        setIsGenerating(false)
      } else {
        // Job still processing, continue polling
        setTimeout(() => pollJobStatus(jobId), 2000) // Poll every 2 seconds
      }
    } catch (error) {
      console.error('Error polling job status:', error)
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
        <div className="w-80 bg-white border-r border-gray-200/60 min-h-screen overflow-y-auto shadow-sm">
          <div className="p-6 border-b border-gray-100">
            <div className="flex items-center mb-2">
              <div className="p-2 bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl mr-3 shadow-lg">
                <Wand2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-gray-900">AI Generator</h1>
                <p className="text-xs text-gray-500">Create stunning artwork</p>
              </div>
            </div>
          </div>
          <div className="p-6 space-y-8">

            {/* Models Section */}
            <div>
              <div className="flex items-center mb-4">
                <div className="w-2 h-2 bg-purple-500 rounded-full mr-2"></div>
                <h3 className="text-sm font-semibold text-gray-800 uppercase tracking-wide">AI Models</h3>
                {isLoadingModels && (
                  <div className="ml-2">
                    <Loader2 className="w-3 h-3 animate-spin text-purple-500" />
                  </div>
                )}
              </div>
              <div className="space-y-3">
                {availableModels.map((model) => (
                  <button
                    key={model.id}
                    onClick={() => setSelectedModel(model.id)}
                    disabled={isLoadingModels}
                    className={`w-full p-4 text-left rounded-xl border transition-all duration-200 group ${
                      selectedModel === model.id
                        ? 'border-purple-500 bg-gradient-to-r from-purple-50 to-blue-50 shadow-md'
                        : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'
                    } ${isLoadingModels ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="font-medium text-gray-900 text-sm mb-1">{model.name}</div>
                        <div className="text-xs text-gray-500 leading-relaxed">{model.description}</div>
                      </div>
                      {selectedModel === model.id && (
                        <div className="w-2 h-2 bg-purple-500 rounded-full ml-2 mt-1"></div>
                      )}
                    </div>
                  </button>
                ))}
                {!isLoadingModels && availableModels.length === 0 && (
                  <div className="p-4 text-center text-gray-500 text-sm">
                    No models available
                  </div>
                )}
              </div>
            </div>

            {/* Trigger Words Section */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-amber-500 rounded-full mr-2"></div>
                  <h3 className="text-sm font-semibold text-gray-800 uppercase tracking-wide">Trigger Words</h3>
                </div>
                <button
                  onClick={addTriggerWords}
                  className="text-xs px-3 py-1.5 bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 rounded-full hover:from-purple-200 hover:to-blue-200 transition-all duration-200 font-medium"
                >
                  Add All
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {triggerWords.map((word, index) => (
                  <span
                    key={index}
                    className="px-3 py-1.5 bg-gray-100 text-gray-700 text-xs rounded-full hover:bg-gray-200 transition-colors cursor-default border border-gray-200"
                  >
                    {word}
                  </span>
                ))}
              </div>
            </div>

            {/* Add LoRA Section */}
            <div>
              <div className="flex items-center mb-4">
                <div className="w-2 h-2 bg-emerald-500 rounded-full mr-2"></div>
                <h3 className="text-sm font-semibold text-gray-800 uppercase tracking-wide">LoRA Enhancement</h3>
              </div>
              <button className="w-full p-4 border-2 border-dashed border-gray-300 rounded-xl text-gray-500 hover:border-purple-400 hover:text-purple-600 hover:bg-purple-50/50 transition-all duration-200 flex items-center justify-center group">
                <Plus className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                <span className="text-sm font-medium">Auto-detect LoRA</span>
              </button>
            </div>

            {/* Settings Section */}
            <div>
              <div className="flex items-center mb-4">
                <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                <h3 className="text-sm font-semibold text-gray-800 uppercase tracking-wide">Generation Settings</h3>
              </div>

              {/* Aspect Ratio */}
              <div className="mb-6">
                <label className="block text-xs font-semibold text-gray-700 mb-3 uppercase tracking-wider">Aspect Ratio</label>
                <select
                  value={selectedAspectRatio.value}
                  onChange={(e) => {
                    const ratio = aspectRatios.find(r => r.value === e.target.value)
                    if (ratio) handleAspectRatioChange(ratio)
                  }}
                  className="w-full p-3 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 bg-gray-50 hover:bg-white"
                >
                  {aspectRatios.map((ratio) => (
                    <option key={ratio.value} value={ratio.value}>
                      {ratio.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Width and Height */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-3 uppercase tracking-wider">Width</label>
                  <input
                    type="number"
                    value={width}
                    onChange={(e) => setWidth(Number(e.target.value))}
                    className="w-full p-3 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 bg-gray-50 hover:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-3 uppercase tracking-wider">Height</label>
                  <input
                    type="number"
                    value={height}
                    onChange={(e) => setHeight(Number(e.target.value))}
                    className="w-full p-3 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 bg-gray-50 hover:bg-white"
                  />
                </div>
              </div>

              {/* Sampling Method */}
              <div className="mb-6">
                <label className="block text-xs font-semibold text-gray-700 mb-3 uppercase tracking-wider">Sampling Method</label>
                <select
                  value={samplingMethod}
                  onChange={(e) => setSamplingMethod(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 bg-gray-50 hover:bg-white"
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
                className="flex items-center justify-between w-full p-4 text-sm text-gray-700 hover:bg-gray-50 rounded-xl border border-gray-200 hover:border-gray-300 transition-all duration-200 group"
              >
                <span className="flex items-center">
                  <div className="p-1.5 bg-gray-100 rounded-lg mr-3 group-hover:bg-gray-200 transition-colors">
                    <Settings className="w-3.5 h-3.5" />
                  </div>
                  <span className="font-medium">Advanced Settings</span>
                </span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${showAdvanced ? 'rotate-180' : ''}`} />
              </button>

              {/* Advanced Settings */}
              {showAdvanced && (
                <div className="mt-6 p-4 bg-gray-50/50 rounded-xl border border-gray-100">
                  <div className="space-y-6">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-3 uppercase tracking-wider">Sampling Steps</label>
                      <div className="relative">
                        <input
                          type="range"
                          min="1"
                          max="50"
                          value={samplingSteps}
                          onChange={(e) => setSamplingSteps(Number(e.target.value))}
                          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                        />
                        <div className="flex justify-between text-xs text-gray-500 mt-2">
                          <span>1</span>
                          <span className="px-2 py-1 bg-white rounded-md border text-gray-700 font-medium">{samplingSteps}</span>
                          <span>50</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-3 uppercase tracking-wider">CFG Scale</label>
                      <div className="relative">
                        <input
                          type="range"
                          min="1"
                          max="20"
                          step="0.5"
                          value={cfgScale}
                          onChange={(e) => setCfgScale(Number(e.target.value))}
                          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                        />
                        <div className="flex justify-between text-xs text-gray-500 mt-2">
                          <span>1</span>
                          <span className="px-2 py-1 bg-white rounded-md border text-gray-700 font-medium">{cfgScale}</span>
                          <span>20</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-3 uppercase tracking-wider">Seed</label>
                      <input
                        type="text"
                        value={seed}
                        onChange={(e) => setSeed(e.target.value)}
                        placeholder="Empty for random"
                        className="w-full p-3 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 bg-white"
                      />
                    </div>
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
