import { NextResponse } from 'next/server'

const PEXELS_API_KEY = process.env.PEXELS_API_KEY || ''

const GENRE_VIDEO_MAP: Record<string, string[]> = {
  'Electronic/EDM': ['neon lights', 'synthwave', 'cyberpunk city', 'digital abstract'],
  'Hip-Hop/Rap': ['urban city', 'street art', 'night life', 'graffiti'],
  'Pop': ['colorful abstract', 'dance', 'sunset', 'confetti'],
  'Rock': ['lightning storm', 'fire', 'concert stage', 'mountains'],
  'R&B/Soul': ['smooth jazz', 'rain drops', 'candle light', 'ocean waves'],
  'Lo-Fi': ['study room', 'rain window', 'cozy cafe', 'anime aesthetic'],
  'Trap': ['dark alley', 'neon signs', 'urban night', 'smoke abstract'],
  'Jazz': ['city skyline', 'smoke abstract', 'piano keys', 'vintage lounge'],
  'Classical': ['orchestra', 'concert hall', 'ballet', 'nature cinematic'],
  'Ambient': ['space nebula', 'underwater', 'forest fog', 'aurora borealis'],
  'Film': ['cinematic landscape', 'movie set', 'dramatic sky', 'city timelapse'],
  'Digital Art': ['digital painting', 'abstract art', 'neon colors', 'creative design'],
  'Game Assets': ['pixel art', 'retro gaming', 'virtual world', 'fantasy landscape'],
  'default': ['abstract art', 'colorful waves', 'light show', 'creative visual'],
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const query = searchParams.get('query') || ''
  const genre = searchParams.get('genre') || ''
  const type = searchParams.get('type') || 'videos' // 'videos' or 'photos'
  const perPage = searchParams.get('per_page') || '5'

  // If no API key, return placeholder URLs from free sources
  if (!PEXELS_API_KEY) {
    const placeholders = getFreeVideoUrls(genre || query, parseInt(perPage))
    return NextResponse.json({
      source: 'free',
      results: placeholders,
    })
  }

  try {
    const searchQuery = query || (genre && GENRE_VIDEO_MAP[genre]?.[0]) || 'abstract art'
    const endpoint = type === 'videos'
      ? `https://api.pexels.com/videos/search?query=${encodeURIComponent(searchQuery)}&per_page=${perPage}&size=medium`
      : `https://api.pexels.com/v1/search?query=${encodeURIComponent(searchQuery)}&per_page=${perPage}`

    const response = await fetch(endpoint, {
      headers: {
        'Authorization': PEXELS_API_KEY,
      },
    })

    const data = await response.json()

    if (type === 'videos') {
      const results = (data.videos || []).map((video: any) => ({
        id: video.id,
        url: video.video_files?.find((f: any) => f.width === 1280 || f.width === 960)?.link || video.video_files?.[0]?.link,
        thumbnail: video.image,
        width: video.width,
        height: video.height,
        duration: video.duration,
      }))
      return NextResponse.json({ source: 'pexels', results })
    } else {
      const results = (data.photos || []).map((photo: any) => ({
        id: photo.id,
        url: photo.src?.large || photo.src?.medium,
        thumbnail: photo.src?.medium,
        width: photo.width,
        height: photo.height,
        photographer: photo.photographer,
      }))
      return NextResponse.json({ source: 'pexels', results })
    }
  } catch (error: any) {
    return NextResponse.json(
      { error: 'Failed to fetch from Pexels', details: error.message },
      { status: 500 }
    )
  }
}

function getFreeVideoUrls(query: string, count: number) {
  // Free stock video sources (Pexels direct video URLs that work without API)
  const freeVideos = [
    {
      id: 'free-1',
      url: 'https://videos.pexels.com/video-files/3129671/3129671-uhd_2560_1440_30fps.mp4',
      thumbnail: 'https://images.pexels.com/photos/3129671/pexels-photo-3129671.jpeg',
      width: 2560,
      height: 1440,
      duration: 15,
      query: 'abstract',
    },
    {
      id: 'free-2',
      url: 'https://videos.pexels.com/video-files/3141210/3141210-uhd_2560_1440_30fps.mp4',
      thumbnail: 'https://images.pexels.com/photos/3141210/pexels-photo-3141210.jpeg',
      width: 2560,
      height: 1440,
      duration: 12,
      query: 'neon',
    },
    {
      id: 'free-3',
      url: 'https://videos.pexels.com/video-files/3150388/3150388-uhd_2560_1440_25fps.mp4',
      thumbnail: 'https://images.pexels.com/photos/3150388/pexels-photo-3150388.jpeg',
      width: 2560,
      height: 1440,
      duration: 20,
      query: 'nature',
    },
    {
      id: 'free-4',
      url: 'https://videos.pexels.com/video-files/3571264/3571264-uhd_2560_1440_30fps.mp4',
      thumbnail: 'https://images.pexels.com/photos/3571264/pexels-photo-3571264.jpeg',
      width: 2560,
      height: 1440,
      duration: 18,
      query: 'city',
    },
    {
      id: 'free-5',
      url: 'https://videos.pexels.com/video-files/4065924/4065924-uhd_2560_1440_25fps.mp4',
      thumbnail: 'https://images.pexels.com/photos/4065924/pexels-photo-4065924.jpeg',
      width: 2560,
      height: 1440,
      duration: 14,
      query: 'ocean',
    },
    {
      id: 'free-6',
      url: 'https://videos.pexels.com/video-files/4434242/4434242-uhd_2560_1440_25fps.mp4',
      thumbnail: 'https://images.pexels.com/photos/4434242/pexels-photo-4434242.jpeg',
      width: 2560,
      height: 1440,
      duration: 16,
      query: 'space',
    },
  ]

  const genreLower = query.toLowerCase()
  const matched = freeVideos.filter(v =>
    v.query === genreLower ||
    (genreLower.includes('trap') || genreLower.includes('hip')) && v.query === 'city' ||
    (genreLower.includes('lo-fi') || genreLower.includes('chill')) && v.query === 'nature' ||
    (genreLower.includes('edm') || genreLower.includes('electronic')) && v.query === 'neon' ||
    (genreLower.includes('rock') || genreLower.includes('metal')) && v.query === 'space' ||
    v.query === 'abstract'
  )

  const results = matched.length > 0 ? matched : freeVideos.slice(0, count)
  return results.slice(0, count)
}
