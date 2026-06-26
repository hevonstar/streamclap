'use client'

import { useState } from 'react'
import { Navigation } from '@/components/Navigation'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { 
  Search, 
  ShoppingBag, 
  Music, 
  Film, 
  Palette, 
  Gamepad2, 
  ExternalLink, 
  Heart,
  SlidersHorizontal,
  Star,
  Headphones
} from 'lucide-react'

interface Product {
  id: string
  title: string
  creator: string
  type: 'beat' | 'sample-pack' | 'art' | 'film' | 'game-asset' | 'service'
  price: number
  currency: string
  image: string
  description: string
  rating: number
  sales: number
  category: string
  tags: string[]
}

const DEMO_PRODUCTS: Product[] = [
  {
    id: '1',
    title: 'Dark Trap Beat - "Shadow Realm"',
    creator: 'BeatMaker3000',
    type: 'beat',
    price: 29.99,
    currency: 'USDC',
    image: '',
    description: 'Hard-hitting trap beat with dark melodies. WAV + Stems included. Unlimited lease.',
    rating: 4.8,
    sales: 234,
    category: 'music',
    tags: ['trap', 'dark', 'unlimited-lease'],
  },
  {
    id: '2',
    title: 'Cinematic Orchestral Pack',
    creator: 'EpicSounds',
    type: 'sample-pack',
    price: 49.99,
    currency: 'USDC',
    image: '',
    description: '200+ orchestral loops and one-shots. Perfect for film scores and trailers.',
    rating: 4.9,
    sales: 567,
    category: 'music',
    tags: ['orchestral', 'cinematic', 'samples'],
  },
  {
    id: '3',
    title: 'Neon City Background - NFT',
    creator: 'CyberArtist',
    type: 'art',
    price: 15.00,
    currency: 'SOL',
    image: '',
    description: '4K cyberpunk cityscape. 1/1 NFT. Commercial use included.',
    rating: 4.7,
    sales: 89,
    category: 'art',
    tags: ['cyberpunk', 'nft', '4k'],
  },
  {
    id: '4',
    title: '2D Character Sprite Pack',
    creator: 'PixelForge',
    type: 'game-asset',
    price: 19.99,
    currency: 'USDC',
    image: '',
    description: '50 animated character sprites. Idle, walk, run, attack animations included.',
    rating: 4.6,
    sales: 312,
    category: 'games',
    tags: ['pixel-art', 'sprites', 'animation'],
  },
  {
    id: '5',
    title: 'Mixing & Mastering Service',
    creator: 'StudioPro',
    type: 'service',
    price: 199.00,
    currency: 'USDC',
    image: '',
    description: 'Professional mixing and mastering. 2 revisions included. 48-hour turnaround.',
    rating: 5.0,
    sales: 156,
    category: 'music',
    tags: ['mixing', 'mastering', 'service'],
  },
  {
    id: '6',
    title: 'Lo-Fi Loop Kit - "Chill Sessions"',
    creator: 'LoFiLab',
    type: 'sample-pack',
    price: 12.99,
    currency: 'USDC',
    image: '',
    description: '50 lo-fi loops. Rhodes, guitar, and ambient textures. Royalty free.',
    rating: 4.8,
    sales: 891,
    category: 'music',
    tags: ['lo-fi', 'loops', 'royalty-free'],
  },
]

const TYPE_FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'beat', label: 'Beats', icon: Music },
  { key: 'sample-pack', label: 'Sample Packs', icon: Headphones },
  { key: 'art', label: 'Art', icon: Palette },
  { key: 'game-asset', label: 'Game Assets', icon: Gamepad2 },
  { key: 'service', label: 'Services', icon: Star },
]

export default function MarketplacePage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeType, setActiveType] = useState('all')
  const [likedProducts, setLikedProducts] = useState<Set<string>>(new Set())

  const filteredProducts = DEMO_PRODUCTS.filter(product => {
    const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.creator.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesType = activeType === 'all' || product.type === activeType
    return matchesSearch && matchesType
  })

  const toggleLike = (id: string) => {
    setLikedProducts(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const getTypeIcon = (type: Product['type']) => {
    switch (type) {
      case 'beat': return Music
      case 'sample-pack': return Headphones
      case 'art': return Palette
      case 'game-asset': return Gamepad2
      case 'service': return Star
      case 'film': return Film
      default: return ShoppingBag
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Marketplace</h1>
          <p className="text-gray-400">Buy beats, samples, art, game assets, and services from creators worldwide</p>
        </div>

        {/* Search & Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input
              placeholder="Search beats, samples, art, services..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-gray-900 border-white/10 text-white"
            />
          </div>
          <Button variant="outline" className="border-white/10 text-gray-400">
            <SlidersHorizontal className="w-4 h-4 mr-2" />
            Filters
          </Button>
        </div>

        {/* Type Filters */}
        <div className="flex items-center gap-2 mb-8 overflow-x-auto hide-scrollbar pb-2">
          {TYPE_FILTERS.map((filter) => (
            <Button
              key={filter.key}
              variant={activeType === filter.key ? 'default' : 'outline'}
              size="sm"
              onClick={() => setActiveType(filter.key)}
              className={
                activeType === filter.key
                  ? 'bg-brand-600 hover:bg-brand-700 text-white'
                  : 'border-white/10 text-gray-400 hover:text-white hover:bg-white/5'
              }
            >
              {filter.icon && <filter.icon className="w-4 h-4 mr-1" />}
              {filter.label}
            </Button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => {
            const TypeIcon = getTypeIcon(product.type)
            return (
              <Card key={product.id} className="bg-gray-900/50 border-white/5 hover:border-white/20 transition-all group">
                {/* Product Image Placeholder */}
                <div className="relative h-48 bg-gradient-to-br from-brand-900/50 to-purple-900/30 flex items-center justify-center">
                  <TypeIcon className="w-16 h-16 text-brand-400/50" />
                  <div className="absolute top-3 right-3">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => toggleLike(product.id)}
                      className="h-8 w-8 p-0 bg-black/40 backdrop-blur-sm hover:bg-black/60"
                    >
                      <Heart className={`w-4 h-4 ${likedProducts.has(product.id) ? 'fill-red-500 text-red-500' : 'text-white'}`} />
                    </Button>
                  </div>
                  <div className="absolute top-3 left-3">
                    <Badge className="bg-brand-600/80 backdrop-blur-sm">
                      <TypeIcon className="w-3 h-3 mr-1" />
                      {product.type.replace('-', ' ')}
                    </Badge>
                  </div>
                </div>

                <CardContent className="p-5">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-white font-semibold group-hover:text-brand-400 transition-colors line-clamp-1">
                        {product.title}
                      </h3>
                      <p className="text-gray-400 text-sm">by {product.creator}</p>
                    </div>
                  </div>

                  <p className="text-gray-500 text-sm mb-3 line-clamp-2">{product.description}</p>

                  <div className="flex flex-wrap gap-1 mb-3">
                    {product.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs border-white/10 text-gray-500">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-1 mb-1">
                        <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                        <span className="text-white text-sm font-medium">{product.rating}</span>
                        <span className="text-gray-500 text-xs">({product.sales} sales)</span>
                      </div>
                      <div className="text-xl font-bold text-brand-400">
                        {product.price} {product.currency}
                      </div>
                    </div>
                    <Button size="sm" className="bg-brand-600 hover:bg-brand-700 text-white">
                      <ShoppingBag className="w-4 h-4 mr-1" />
                      Buy
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <ShoppingBag className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <p className="text-gray-400 text-lg">No products found</p>
            <p className="text-gray-600 text-sm">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  )
}
