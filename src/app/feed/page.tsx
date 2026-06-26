'use client'

import { useState, useMemo, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { Navigation } from '@/components/Navigation'
import { VideoFeed } from '@/components/VideoFeed'
import { Music, Film, Palette, Gamepad2, Filter } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

const DEMO_ITEMS = [
  {
    id: '1',
    title: 'Midnight Vibes (Official)',
    artist: 'DJ Synthwave',
    genre: 'Electronic/EDM',
    description: 'Late night synthwave masterpiece. Perfect for coding sessions and night drives.',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    coverUrl: '',
    videoUrl: 'https://videos.pexels.com/video-files/3129957/3129957-uhd_2560_1440_30fps.mp4',
    artistAvatar: '',
    likes: 2847,
    comments: 193,
    socialLinks: [
      { platform: 'Spotify', url: 'https://open.spotify.com', color: 'bg-green-500' },
      { platform: 'Twitter', url: 'https://twitter.com', color: 'bg-blue-400' },
    ],
    category: 'music' as const,
  },
  {
    id: '2',
    title: 'Urban Canvas - NFT Collection',
    artist: 'PixelDreamer',
    genre: 'Digital Art',
    description: '1/1 generative art piece. 4096x4096 resolution. CC0 license. Minted on Solana.',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    coverUrl: '',
    videoUrl: 'https://videos.pexels.com/video-files/3141208/3141208-uhd_2560_1440_25fps.mp4',
    artistAvatar: '',
    likes: 1523,
    comments: 87,
    socialLinks: [
      { platform: 'OpenSea', url: 'https://opensea.io', color: 'bg-blue-500' },
      { platform: 'Instagram', url: 'https://instagram.com', color: 'bg-pink-500' },
    ],
    category: 'art' as const,
  },
  {
    id: '3',
    title: 'Neon Dreams - Short Film',
    artist: 'CyberVisions',
    genre: 'Film',
    description: 'A 12-minute cyberpunk short film exploring identity in the digital age. Winner of 3 indie awards.',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    coverUrl: '',
    videoUrl: 'https://videos.pexels.com/video-files/3571264/3571264-uhd_2560_1440_30fps.mp4',
    artistAvatar: '',
    likes: 4201,
    comments: 312,
    socialLinks: [
      { platform: 'YouTube', url: 'https://youtube.com', color: 'bg-red-500' },
      { platform: 'Vimeo', url: 'https://vimeo.com', color: 'bg-blue-600' },
    ],
    category: 'film' as const,
  },
  {
    id: '4',
    title: 'Lo-Fi Beats Vol. 3',
    artist: 'ChillHop Studio',
    genre: 'Lo-Fi',
    description: '20 lo-fi beats for studying, relaxing, and creating. Royalty free. Use in your next project.',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    coverUrl: '',
    videoUrl: 'https://videos.pexels.com/video-files/3571294/3571294-uhd_2560_1440_30fps.mp4',
    artistAvatar: '',
    likes: 7821,
    comments: 456,
    socialLinks: [
      { platform: 'Bandcamp', url: 'https://bandcamp.com', color: 'bg-cyan-500' },
      { platform: 'SoundCloud', url: 'https://soundcloud.com', color: 'bg-orange-500' },
    ],
    category: 'music' as const,
  },
  {
    id: '5',
    title: 'Pixel Warrior - Game Asset Pack',
    artist: 'RetroForge',
    genre: 'Game Assets',
    description: '128 pixel art sprites and tilesets for 2D platformers. Includes source files and animations.',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
    coverUrl: '',
    videoUrl: 'https://videos.pexels.com/video-files/3150386/3150386-uhd_2560_1440_25fps.mp4',
    artistAvatar: '',
    likes: 3156,
    comments: 201,
    socialLinks: [
      { platform: 'Itch.io', url: 'https://itch.io', color: 'bg-red-400' },
      { platform: 'Twitter', url: 'https://twitter.com', color: 'bg-blue-400' },
    ],
    category: 'games' as const,
  },
  {
    id: '6',
    title: 'Trap Nation Remix',
    artist: 'BassDropper',
    genre: 'Trap',
    description: 'Heavy 808s and aggressive trap production. DM for collabs. Available on all platforms.',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
    coverUrl: '',
    videoUrl: 'https://videos.pexels.com/video-files/4434238/4434238-uhd_2560_1440_25fps.mp4',
    artistAvatar: '',
    likes: 5632,
    comments: 389,
    socialLinks: [
      { platform: 'Spotify', url: 'https://open.spotify.com', color: 'bg-green-500' },
      { platform: 'TikTok', url: 'https://tiktok.com', color: 'bg-black' },
    ],
    category: 'music' as const,
  },
]

const CATEGORY_FILTERS = [
  { key: 'all', label: 'All', icon: Filter },
  { key: 'music', label: 'Music', icon: Music },
  { key: 'film', label: 'Film', icon: Film },
  { key: 'art', label: 'Art', icon: Palette },
  { key: 'games', label: 'Games', icon: Gamepad2 },
]

function FeedContent() {
  const searchParams = useSearchParams()
  const catParam = searchParams.get('cat') || 'all'
  const [activeCategory, setActiveCategory] = useState(catParam)

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return DEMO_ITEMS
    return DEMO_ITEMS.filter(item => item.category === activeCategory)
  }, [activeCategory])

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Category Filter Bar */}
      <div className="fixed top-16 left-0 right-0 z-40 bg-black/80 backdrop-blur-xl border-b border-white/5">
        <div className="flex items-center gap-2 px-4 py-3 overflow-x-auto hide-scrollbar max-w-7xl mx-auto">
          {CATEGORY_FILTERS.map((cat) => (
            <Button
              key={cat.key}
              variant={activeCategory === cat.key ? 'default' : 'outline'}
              size="sm"
              onClick={() => setActiveCategory(cat.key)}
              className={
                activeCategory === cat.key
                  ? 'bg-brand-600 hover:bg-brand-700 text-white'
                  : 'border-white/10 text-gray-400 hover:text-white hover:bg-white/5'
              }
            >
              <cat.icon className="w-4 h-4 mr-1" />
              {cat.label}
            </Button>
          ))}
          <Badge variant="outline" className="ml-2 border-white/10 text-gray-500">
            {filteredItems.length} items
          </Badge>
        </div>
      </div>

      {/* Feed */}
      <div className="pt-[52px]">
        <VideoFeed items={filteredItems} />
      </div>
    </div>
  )
}

export default function FeedPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background flex items-center justify-center"><p className="text-gray-500">Loading feed...</p></div>}>
      <FeedContent />
    </Suspense>
  )
}
