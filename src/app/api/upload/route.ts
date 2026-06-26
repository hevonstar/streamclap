import { NextResponse } from 'next/server'

// Vercel uses serverless functions - filesystem writes don't persist.
// For production, use Vercel Blob, Cloudflare R2, or Pinata/IPFS for storage.
// This route validates uploads and returns a client-side upload URL.

const MAX_SIZE = 100 * 1024 * 1024 // 100MB
const ALLOWED_TYPES = [
  'image/jpeg', 'image/png', 'image/gif', 'image/webp',
  'audio/mpeg', 'audio/wav', 'audio/ogg',
  'video/mp4', 'video/webm',
]

export async function POST(request: Request) {
  try {
    const formData = await request.formData()
    const file = formData.get('file') as File

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 })
    }

    if (file.size > MAX_SIZE) {
      return NextResponse.json({ error: 'File too large. Max size: 100MB' }, { status: 400 })
    }

    if (!ALLOWED_TYPES.includes(file.type)) {
      return NextResponse.json({ error: 'File type not allowed' }, { status: 400 })
    }

    // Generate a unique ID for this upload
    const uploadId = `${Date.now()}-${Math.random().toString(36).substring(7)}`
    const ext = file.name.split('.').pop()

    // For now, return the file data as a data URL for client-side use
    // In production, replace with Vercel Blob or IPFS upload
    const bytes = await file.arrayBuffer()
    const base64 = Buffer.from(bytes).toString('base64')
    const dataUrl = `data:${file.type};base64,${base64}`

    return NextResponse.json({
      uploadId,
      url: dataUrl,
      filename: `${uploadId}.${ext}`,
      originalName: file.name,
      size: file.size,
      type: file.type,
      note: 'For production, connect Vercel Blob or IPFS for permanent storage',
    })
  } catch (error: any) {
    return NextResponse.json(
      { error: 'Upload failed', details: error.message },
      { status: 500 }
    )
  }
}
