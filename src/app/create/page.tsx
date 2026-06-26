'use client'

import { useState, useRef } from 'react'
import { Navigation } from '@/components/Navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Sparkles, 
  Image, 
  Video, 
  Upload, 
  Download, 
  Copy, 
  RefreshCw,
  Wand2,
  Palette,
  Layers,
  Type,
  Music,
  Film,
  Loader2,
  Check,
  Wand
} from 'lucide-react'
import { toast } from 'sonner'

const STYLE_PRESETS = [
  { name: 'Cyberpunk Neon', prompt: 'cyberpunk neon city, glowing lights, futuristic, 4k, cinematic' },
  { name: 'Lo-Fi Aesthetic', prompt: 'lo-fi anime aesthetic, cozy room, rain outside window, warm lighting, study vibes' },
  { name: 'Abstract Waves', prompt: 'abstract colorful waves, flowing liquid art, vibrant gradient, digital art' },
  { name: 'Dark Moody', prompt: 'dark moody atmosphere, dramatic lighting, cinematic, film noir style' },
  { name: 'Retro Vaporwave', prompt: 'vaporwave aesthetic, retro 80s, neon grid, sunset, chrome text' },
  { name: 'Nature Ambient', prompt: 'serene nature landscape, misty mountains, golden hour, peaceful, cinematic' },
  { name: 'Pixel Art', prompt: 'pixel art style, retro game, 16-bit, colorful sprites, nostalgic' },
  { name: 'Minimal Clean', prompt: 'minimalist design, clean lines, simple shapes, modern art, white space' },
]

const GENRE_STYLES: Record<string, string[]> = {
  'Electronic/EDM': ['cyberpunk neon city', 'laser light show', 'digital abstract', 'futuristic DJ booth'],
  'Hip-Hop/Rap': ['urban street art', 'graffiti wall', 'night city', 'golden chains'],
  'Pop': ['colorful confetti', 'stage lights', 'pastel dreams', 'sparkle effects'],
  'Rock': ['fire and flames', 'electric guitar', 'storm clouds', 'dark stage'],
  'Lo-Fi': ['cozy study room', 'rain on window', 'anime cafe', 'sunset view'],
  'Trap': ['dark alley neon', 'smoke effects', 'purple haze', 'urban night'],
}

export default function CreatePage() {
  const [activeTab, setActiveTab] = useState('art')
  const [prompt, setPrompt] = useState('')
  const [selectedStyle, setSelectedStyle] = useState('')
  const [generatedImages, setGeneratedImages] = useState<string[]>([])
  const [isGenerating, setIsGenerating] = useState(false)
  const [selectedGenre, setSelectedGenre] = useState('')
  const [customStyle, setCustomStyle] = useState('')
  const [imageSize, setImageSize] = useState({ width: 1024, height: 1024 })
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleGenerate = async () => {
    if (!prompt && !selectedStyle) {
      toast.error('Please enter a prompt or select a style')
      return
    }

    setIsGenerating(true)
    const fullPrompt = prompt || selectedStyle

    try {
      const response = await fetch(`/api/generate?prompt=${encodeURIComponent(fullPrompt)}&width=${imageSize.width}&height=${imageSize.height}`)
      const data = await response.json()

      if (data.url) {
        setGeneratedImages(prev => [data.url, ...prev])
        toast.success('Image generated!')
      }
    } catch (error) {
      toast.error('Generation failed. Please try again.')
    }

    setIsGenerating(false)
  }

  const handleStyleSelect = (style: typeof STYLE_PRESETS[0]) => {
    setSelectedStyle(style.prompt)
    setPrompt(style.prompt)
  }

  const handleGenreStyle = (genre: string, style: string) => {
    const fullPrompt = `${style}, music album cover art, high quality, detailed`
    setSelectedGenre(genre)
    setPrompt(fullPrompt)
  }

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const formData = new FormData()
    formData.append('file', file)

    try {
      toast.info('Uploading...')
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      })
      const data = await response.json()

      if (data.url) {
        toast.success('File uploaded!')
      }
    } catch (error) {
      toast.error('Upload failed')
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center">
            <Wand2 className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">Create Studio</h1>
            <p className="text-gray-400">Generate AI art, visuals, and content for your projects</p>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="bg-gray-900 border-white/5 mb-6">
            <TabsTrigger value="art" className="data-[state=active]:bg-brand-600">
              <Image className="w-4 h-4 mr-2" />
              AI Art
            </TabsTrigger>
            <TabsTrigger value="templates" className="data-[state=active]:bg-brand-600">
              <Palette className="w-4 h-4 mr-2" />
              Templates
            </TabsTrigger>
            <TabsTrigger value="upload" className="data-[state=active]:bg-brand-600">
              <Upload className="w-4 h-4 mr-2" />
              Upload
            </TabsTrigger>
            <TabsTrigger value="gallery" className="data-[state=active]:bg-brand-600">
              <Layers className="w-4 h-4 mr-2" />
              Gallery
            </TabsTrigger>
          </TabsList>

          {/* AI Art Generation */}
          <TabsContent value="art">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Generation Form */}
              <Card className="bg-gray-900/50 border-white/5">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-brand-400" />
                    AI Image Generator
                  </CardTitle>
                  <p className="text-gray-400 text-sm">Powered by Pollinations.ai - Free, no API key needed</p>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Prompt Input */}
                  <div>
                    <label className="text-sm text-gray-400 mb-2 block">Describe your image</label>
                    <Textarea
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      placeholder="A cyberpunk city at night with neon lights reflecting on wet streets..."
                      className="bg-gray-800 border-white/10 text-white min-h-[100px]"
                    />
                  </div>

                  {/* Style Presets */}
                  <div>
                    <label className="text-sm text-gray-400 mb-2 block">Style Presets</label>
                    <div className="grid grid-cols-2 gap-2">
                      {STYLE_PRESETS.map((style) => (
                        <Button
                          key={style.name}
                          variant={selectedStyle === style.prompt ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => handleStyleSelect(style)}
                          className={
                            selectedStyle === style.prompt
                              ? 'bg-brand-600 text-white'
                              : 'border-white/10 text-gray-400 hover:text-white text-left'
                          }
                        >
                          {style.name}
                        </Button>
                      ))}
                    </div>
                  </div>

                  {/* Image Size */}
                  <div>
                    <label className="text-sm text-gray-400 mb-2 block">Image Size</label>
                    <div className="flex gap-2">
                      {[
                        { w: 1024, h: 1024, label: '1:1 Square' },
                        { w: 1280, h: 720, label: '16:9 Landscape' },
                        { w: 720, h: 1280, label: '9:16 Portrait' },
                      ].map((size) => (
                        <Button
                          key={size.label}
                          variant={imageSize.width === size.w ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => setImageSize({ width: size.w, height: size.h })}
                          className={
                            imageSize.width === size.w
                              ? 'bg-brand-600 text-white'
                              : 'border-white/10 text-gray-400'
                          }
                        >
                          {size.label}
                        </Button>
                      ))}
                    </div>
                  </div>

                  {/* Generate Button */}
                  <Button
                    onClick={handleGenerate}
                    disabled={isGenerating || (!prompt && !selectedStyle)}
                    className="w-full bg-gradient-to-r from-brand-600 to-purple-600 hover:from-brand-700 hover:to-purple-700 text-white"
                  >
                    {isGenerating ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4 mr-2" />
                        Generate Image
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>

              {/* Generated Preview */}
              <Card className="bg-gray-900/50 border-white/5">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Image className="w-5 h-5" />
                    Generated Images
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {generatedImages.length === 0 ? (
                    <div className="border-2 border-dashed border-white/10 rounded-lg p-12 text-center">
                      <Image className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                      <p className="text-gray-400">No images generated yet</p>
                      <p className="text-gray-600 text-sm mt-2">Enter a prompt and click Generate to create AI art</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-4">
                      {generatedImages.map((url, i) => (
                        <div key={i} className="relative group rounded-lg overflow-hidden bg-gray-800">
                          <img
                            src={url}
                            alt={`Generated ${i + 1}`}
                            className="w-full aspect-square object-cover"
                          />
                          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                            <Button
                              size="sm"
                              onClick={() => window.open(url, '_blank')}
                              className="bg-white/20 hover:bg-white/30"
                            >
                              <Download className="w-4 h-4" />
                            </Button>
                            <Button
                              size="sm"
                              onClick={() => {
                                navigator.clipboard.writeText(url)
                                toast.success('URL copied!')
                              }}
                              className="bg-white/20 hover:bg-white/30"
                            >
                              <Copy className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Templates */}
          <TabsContent value="templates">
            <Card className="bg-gray-900/50 border-white/5">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Palette className="w-5 h-5" />
                  Genre-Based Templates
                </CardTitle>
                <p className="text-gray-400 text-sm">Quick-generate visuals tailored to specific music genres</p>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {Object.entries(GENRE_STYLES).map(([genre, styles]) => (
                    <Card key={genre} className="bg-gray-800/50 border-white/5">
                      <CardContent className="p-4">
                        <h3 className="text-white font-semibold mb-3">{genre}</h3>
                        <div className="flex flex-wrap gap-2">
                          {styles.map((style) => (
                            <Button
                              key={style}
                              variant="outline"
                              size="sm"
                              onClick={() => handleGenreStyle(genre, style)}
                              className="border-white/10 text-gray-400 hover:text-white text-xs"
                            >
                              <Wand className="w-3 h-3 mr-1" />
                              {style}
                            </Button>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Upload */}
          <TabsContent value="upload">
            <Card className="bg-gray-900/50 border-white/5">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Upload className="w-5 h-5" />
                  Upload Your Content
                </CardTitle>
                <p className="text-gray-400 text-sm">Upload images, audio, and video files</p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div
                  className="border-2 border-dashed border-white/10 rounded-lg p-16 text-center hover:border-brand-500/50 transition-colors cursor-pointer"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-400 text-lg mb-2">Drag & drop or click to upload</p>
                  <p className="text-gray-600 text-sm">
                    Supports: MP3, WAV, PNG, JPG, GIF, MP4, WebM (max 100MB)
                  </p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*,audio/*,video/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-gray-800/50 rounded-lg">
                    <Image className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                    <p className="text-white text-sm font-medium">Images</p>
                    <p className="text-gray-500 text-xs">PNG, JPG, GIF, WebP</p>
                  </div>
                  <div className="text-center p-4 bg-gray-800/50 rounded-lg">
                    <Music className="w-8 h-8 text-green-400 mx-auto mb-2" />
                    <p className="text-white text-sm font-medium">Audio</p>
                    <p className="text-gray-500 text-xs">MP3, WAV, OGG</p>
                  </div>
                  <div className="text-center p-4 bg-gray-800/50 rounded-lg">
                    <Video className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                    <p className="text-white text-sm font-medium">Video</p>
                    <p className="text-gray-500 text-xs">MP4, WebM</p>
                  </div>
                  <div className="text-center p-4 bg-gray-800/50 rounded-lg">
                    <Layers className="w-8 h-8 text-orange-400 mx-auto mb-2" />
                    <p className="text-white text-sm font-medium">Other</p>
                    <p className="text-gray-500 text-xs">PSD, AI, SVG</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Gallery */}
          <TabsContent value="gallery">
            <Card className="bg-gray-900/50 border-white/5">
              <CardContent className="p-12 text-center">
                <Layers className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <h3 className="text-white text-lg font-semibold mb-2">Your Gallery</h3>
                <p className="text-gray-400 mb-4">Generated and uploaded content will appear here</p>
                <p className="text-gray-600 text-sm">
                  Connect your wallet to save content permanently to Arweave
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
