import { NextResponse } from 'next/server'

// Pollinations.ai - Free, no API key needed
// Docs: https://github.com/pollinations/pollinations

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const prompt = searchParams.get('prompt') || 'abstract art, colorful, vibrant'
  const width = parseInt(searchParams.get('width') || '1024')
  const height = parseInt(searchParams.get('height') || '1024')
  const model = searchParams.get('model') || 'flux'
  const seed = searchParams.get('seed') || String(Math.floor(Math.random() * 100000))

  // Pollinations.ai image generation URL
  // This returns a direct image URL that can be used in <img> tags
  const imageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=${width}&height=${height}&model=${model}&seed=${seed}&nologo=true`

  return NextResponse.json({
    url: imageUrl,
    prompt,
    width,
    height,
    model,
    seed,
  })
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { prompt, width = 1024, height = 1024, model = 'flux', count = 1 } = body

    if (!prompt) {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 })
    }

    const images = []
    for (let i = 0; i < Math.min(count, 4); i++) {
      const seed = Math.floor(Math.random() * 100000)
      images.push({
        url: `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=${width}&height=${height}&model=${model}&seed=${seed}&nologo=true`,
        seed,
      })
    }

    return NextResponse.json({
      prompt,
      images,
      model,
    })
  } catch (error: any) {
    return NextResponse.json(
      { error: 'Generation failed', details: error.message },
      { status: 500 }
    )
  }
}
