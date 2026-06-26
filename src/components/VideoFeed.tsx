'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { Play, Pause, Volume2, VolumeX, Heart, MessageCircle, Share2, Music, ChevronUp, ChevronDown, ExternalLink } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

interface FeedItem {
  id: string
  title: string
  artist: string
  genre: string
  description: string
  audioUrl: string
  coverUrl: string
  videoUrl?: string
  artistAvatar: string
  likes: number
  comments: number
  socialLinks: { platform: string; url: string; color: string }[]
  category: 'music' | 'film' | 'art' | 'games'
}

interface VideoFeedProps {
  items: FeedItem[]
}

// Animated gradient backgrounds as fallback per genre
const GENRE_GRADIENTS: Record<string, string> = {
  'Electronic/EDM': 'from-cyan-600 via-blue-700 to-purple-800',
  'Hip-Hop/Rap': 'from-orange-600 via-red-700 to-purple-800',
  'Pop': 'from-pink-500 via-rose-500 to-red-500',
  'Rock': 'from-red-700 via-orange-800 to-yellow-700',
  'Lo-Fi': 'from-indigo-800 via-purple-700 to-pink-600',
  'Trap': 'from-violet-900 via-purple-800 to-fuchsia-700',
  'Jazz': 'from-amber-700 via-orange-800 to-red-700',
  'Classical': 'from-slate-700 via-blue-800 to-indigo-900',
  'Ambient': 'from-teal-700 via-cyan-800 to-blue-900',
  'Film': 'from-gray-800 via-slate-700 to-zinc-900',
  'Digital Art': 'from-fuchsia-600 via-purple-600 to-indigo-600',
  'Game Assets': 'from-green-600 via-emerald-700 to-teal-800',
  'default': 'from-brand-600 via-purple-700 to-pink-800',
}

function getGradient(genre: string): string {
  return GENRE_GRADIENTS[genre] || GENRE_GRADIENTS['default']
}

export function VideoFeed({ items }: VideoFeedProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(true)
  const [liked, setLiked] = useState<Set<string>>(new Set())
  const [videoLoaded, setVideoLoaded] = useState<Set<string>>(new Set())
  const containerRef = useRef<HTMLDivElement>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const videoRefs = useRef<Map<string, HTMLVideoElement>>(new Map())

  const currentItem = items[currentIndex]

  // Initialize audio element
  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio()
      audioRef.current.volume = 0.7
    }
    return () => {
      audioRef.current?.pause()
      audioRef.current = null
    }
  }, [])

  // Update audio source when item changes
  useEffect(() => {
    if (!audioRef.current || !currentItem) return
    audioRef.current.src = currentItem.audioUrl
    audioRef.current.load()
    setIsPlaying(false)
  }, [currentIndex, currentItem])

  // Handle video autoplay for current item
  useEffect(() => {
    items.forEach((item, index) => {
      const video = videoRefs.current.get(item.id)
      if (!video) return

      if (index === currentIndex && item.videoUrl) {
        video.play().catch(() => {})
      } else {
        video.pause()
      }
    })
  }, [currentIndex, items])

  const togglePlay = useCallback(() => {
    if (!audioRef.current) return
    if (isPlaying) {
      audioRef.current.pause()
      // Also pause all videos
      videoRefs.current.forEach(v => v.pause())
    } else {
      audioRef.current.play().catch(() => {})
      // Also play current video
      const currentVideo = videoRefs.current.get(currentItem?.id)
      if (currentVideo) currentVideo.play().catch(() => {})
    }
    setIsPlaying(!isPlaying)
  }, [isPlaying, currentItem])

  const toggleMute = useCallback(() => {
    videoRefs.current.forEach(v => { v.muted = !isMuted })
    setIsMuted(!isMuted)
  }, [isMuted])

  const toggleLike = useCallback(() => {
    setLiked(prev => {
      const next = new Set(prev)
      if (next.has(currentItem.id)) next.delete(currentItem.id)
      else next.add(currentItem.id)
      return next
    })
  }, [currentItem])

  // Scroll/wheel navigation
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let lastScrollTime = 0
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault()
      const now = Date.now()
      if (now - lastScrollTime < 800) return
      lastScrollTime = now

      if (e.deltaY > 0 && currentIndex < items.length - 1) {
        setCurrentIndex(prev => prev + 1)
      } else if (e.deltaY < 0 && currentIndex > 0) {
        setCurrentIndex(prev => prev - 1)
      }
    }

    container.addEventListener('wheel', handleWheel, { passive: false })
    return () => container.removeEventListener('wheel', handleWheel)
  }, [currentIndex, items.length])

  // Touch navigation
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let touchStartY = 0
    let lastTouchTime = 0

    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY
    }

    const handleTouchEnd = (e: TouchEvent) => {
      const now = Date.now()
      if (now - lastTouchTime < 800) return
      lastTouchTime = now

      const touchEndY = e.changedTouches[0].clientY
      const diff = touchStartY - touchEndY

      if (Math.abs(diff) > 50) {
        if (diff > 0 && currentIndex < items.length - 1) {
          setCurrentIndex(prev => prev + 1)
        } else if (diff < 0 && currentIndex > 0) {
          setCurrentIndex(prev => prev - 1)
        }
      }
    }

    container.addEventListener('touchstart', handleTouchStart, { passive: true })
    container.addEventListener('touchend', handleTouchEnd, { passive: true })
    return () => {
      container.removeEventListener('touchstart', handleTouchStart)
      container.removeEventListener('touchend', handleTouchEnd)
    }
  }, [currentIndex, items.length])

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' && currentIndex < items.length - 1) {
        setCurrentIndex(prev => prev + 1)
      } else if (e.key === 'ArrowUp' && currentIndex > 0) {
        setCurrentIndex(prev => prev - 1)
      } else if (e.key === ' ') {
        e.preventDefault()
        togglePlay()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [currentIndex, items.length, togglePlay])

  const registerVideoRef = useCallback((id: string, el: HTMLVideoElement | null) => {
    if (el) {
      videoRefs.current.set(id, el)
    } else {
      videoRefs.current.delete(id)
    }
  }, [])

  if (!currentItem) {
    return (
      <div className="h-[calc(100vh-64px)] flex items-center justify-center bg-black">
        <p className="text-gray-500">No content available</p>
      </div>
    )
  }

  return (
    <div ref={containerRef} className="relative h-[calc(100vh-64px)] overflow-hidden bg-black snap-container hide-scrollbar">
      {items.map((item, index) => {
        const gradient = getGradient(item.genre)
        const isActive = index === currentIndex

        return (
          <div
            key={item.id}
            className="snap-item relative"
            style={{ display: isActive ? 'block' : 'none' }}
          >
            {/* Video Background */}
            {item.videoUrl && (
              <video
                ref={(el) => registerVideoRef(item.id, el)}
                src={item.videoUrl}
                className="absolute inset-0 w-full h-full object-cover"
                loop
                muted={isMuted}
                playsInline
                preload={Math.abs(index - currentIndex) <= 1 ? 'auto' : 'none'}
                onLoadedData={() => setVideoLoaded(prev => new Set(prev).add(item.id))}
              />
            )}

            {/* Animated Gradient Fallback (always behind video) */}
            <div className={`absolute inset-0 bg-gradient-to-br ${gradient} animate-pulse-slow ${item.videoUrl && videoLoaded.has(item.id) ? 'opacity-0' : 'opacity-100'} transition-opacity duration-1000`} />

            {/* Dark overlay for text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/40" />

            {/* Particle / ambient animation overlay */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-white/5 rounded-full blur-3xl animate-pulse" />
              <div className="absolute bottom-1/3 right-1/4 w-48 h-48 bg-brand-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
            </div>

            {/* Artist Avatar & Info - Bottom Left */}
            <div className="absolute bottom-24 left-4 right-20 z-10">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-full bg-brand-600 flex items-center justify-center text-white font-bold text-lg border-2 border-white/20 overflow-hidden">
                  {item.artistAvatar ? (
                    <img src={item.artistAvatar} alt={item.artist} className="w-full h-full object-cover" />
                  ) : (
                    item.artist[0]
                  )}
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg drop-shadow-lg">{item.artist}</h3>
                  <p className="text-gray-200 text-sm drop-shadow">{item.genre}</p>
                </div>
              </div>

              <h2 className="text-white font-bold text-xl mb-2 drop-shadow-lg">{item.title}</h2>
              <p className="text-gray-200 text-sm line-clamp-2 mb-3 drop-shadow">{item.description}</p>

              {/* Social Links */}
              <div className="flex flex-wrap gap-2">
                {item.socialLinks.map((link, i) => (
                  <a
                    key={i}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${link.color} hover:opacity-80 text-white px-3 py-1 rounded-full text-xs font-medium inline-flex items-center gap-1 transition-opacity backdrop-blur-sm`}
                  >
                    {link.platform}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ))}
              </div>
            </div>

            {/* Right Side Actions */}
            <div className="absolute right-4 bottom-28 z-10 flex flex-col items-center gap-5">
              <button onClick={toggleLike} className="flex flex-col items-center gap-1">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all backdrop-blur-sm ${
                  liked.has(item.id) ? 'bg-red-500/30' : 'bg-black/30'
                }`}>
                  <Heart className={`w-6 h-6 ${liked.has(item.id) ? 'fill-red-500 text-red-500' : 'text-white'}`} />
                </div>
                <span className="text-white text-xs drop-shadow">{item.likes + (liked.has(item.id) ? 1 : 0)}</span>
              </button>

              <button className="flex flex-col items-center gap-1">
                <div className="w-12 h-12 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center">
                  <MessageCircle className="w-6 h-6 text-white" />
                </div>
                <span className="text-white text-xs drop-shadow">{item.comments}</span>
              </button>

              <button className="flex flex-col items-center gap-1">
                <div className="w-12 h-12 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center">
                  <Share2 className="w-6 h-6 text-white" />
                </div>
                <span className="text-white text-xs drop-shadow">Share</span>
              </button>

              <div className="w-12 h-12 rounded-full bg-brand-600 flex items-center justify-center overflow-hidden border-2 border-white/20 backdrop-blur-sm">
                <Music className="w-6 h-6 text-white" />
              </div>
            </div>

            {/* Play/Pause Button Center */}
            <button onClick={togglePlay} className="absolute inset-0 flex items-center justify-center z-10">
              <div className={`w-20 h-20 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center transition-all duration-300 ${
                isPlaying ? 'opacity-0 hover:opacity-100 scale-110' : 'opacity-80 scale-100'
              }`}>
                {isPlaying ? (
                  <Pause className="w-10 h-10 text-white" />
                ) : (
                  <Play className="w-10 h-10 text-white ml-1" />
                )}
              </div>
            </button>

            {/* Mute Button */}
            <button
              onClick={toggleMute}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center"
            >
              {isMuted ? (
                <VolumeX className="w-5 h-5 text-white" />
              ) : (
                <Volume2 className="w-5 h-5 text-white" />
              )}
            </button>

            {/* Scroll Indicator */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 animate-pulse">
              <ChevronUp className="w-4 h-4 text-gray-400" />
              <span className="text-gray-400 text-xs">Scroll</span>
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </div>

            {/* Progress Dots */}
            <div className="absolute right-2 top-1/2 -translate-y-1/2 z-10 flex flex-col gap-1">
              {items.map((_, i) => (
                <div
                  key={i}
                  className={`w-1 rounded-full transition-all ${
                    i === currentIndex ? 'h-4 bg-brand-400' : 'h-1 bg-white/30'
                  }`}
                />
              ))}
            </div>

            {/* Now Playing Badge */}
            <div className="absolute top-4 left-4 z-10">
              <Badge className="bg-brand-600/80 backdrop-blur-sm">
                <Music className="w-3 h-3 mr-1" />
                Now Playing
              </Badge>
            </div>
          </div>
        )
      })}
    </div>
  )
}
