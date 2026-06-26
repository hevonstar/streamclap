'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { Upload, Music, Link as LinkIcon, Hash } from 'lucide-react'

interface SubmissionFormProps {
  onSubmit: (data: {
    artistName: string
    trackTitle: string
    description: string
    genre: string
    durationSecs: number
    soundcloudUrl: string
    spotifyUrl: string
    appleMusicUrl: string
    youtubeUrl: string
    bandcampUrl: string
    otherUrl: string
    twitterUrl: string
    instagramUrl: string
    tiktokUrl: string
    websiteUrl: string
    fileUploadKey: string
    fileUrl: string
    fileMime: string
    fileSizeBytes: number
  }) => void
  connected: boolean
}

const GENRES = [
  'Hip-Hop/Rap',
  'Pop',
  'Rock',
  'Electronic/EDM',
  'R&B/Soul',
  'Jazz',
  'Blues',
  'Country',
  'Folk/Acoustic',
  'Reggae',
  'Punk',
  'Metal',
  'Classical',
  'Ambient',
  'House',
  'Techno',
  'Trap',
  'Lo-Fi',
  'Indie',
  'Alternative',
  'Experimental',
  'Other'
]

export function SubmissionForm({ onSubmit, connected }: SubmissionFormProps) {
  const [formData, setFormData] = useState({
    artistName: '',
    trackTitle: '',
    description: '',
    genre: '',
    durationSecs: 0,
    soundcloudUrl: '',
    spotifyUrl: '',
    appleMusicUrl: '',
    youtubeUrl: '',
    bandcampUrl: '',
    otherUrl: '',
    twitterUrl: '',
    instagramUrl: '',
    tiktokUrl: '',
    websiteUrl: '',
    fileUploadKey: '',
    fileUrl: '',
    fileMime: '',
    fileSizeBytes: 0
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleInputChange = (field: string, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!connected || isSubmitting) return

    // Basic validation
    if (!formData.artistName || !formData.trackTitle || !formData.genre) {
      alert('Please fill in the required fields: Artist Name, Track Title, and Genre')
      return
    }

    if (!formData.soundcloudUrl && !formData.spotifyUrl && !formData.youtubeUrl && !formData.fileUrl) {
      alert('Please provide at least one music link or file upload')
      return
    }

    setIsSubmitting(true)

    try {
      onSubmit(formData)
      
      // Reset form
      setFormData({
        artistName: '',
        trackTitle: '',
        description: '',
        genre: '',
        durationSecs: 0,
        soundcloudUrl: '',
        spotifyUrl: '',
        appleMusicUrl: '',
        youtubeUrl: '',
        bandcampUrl: '',
        otherUrl: '',
        twitterUrl: '',
        instagramUrl: '',
        tiktokUrl: '',
        websiteUrl: '',
        fileUploadKey: '',
        fileUrl: '',
        fileMime: '',
        fileSizeBytes: 0
      })

      alert('Track submitted successfully! It will be reviewed shortly.')
    } catch (error) {
      console.error('Submission error:', error)
      alert('Failed to submit track. Please try again.')
    }

    setIsSubmitting(false)
  }

  const parseDuration = (input: string): number => {
    // Parse formats like "3:45" or "225" (seconds)
    if (input.includes(':')) {
      const [mins, secs] = input.split(':').map(Number)
      return (mins * 60) + secs
    }
    return parseInt(input) || 0
  }

  return (
    <Card className="w-full bg-gray-900 border-gray-700">
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-2">
          <Music className="w-6 h-6" />
          Submit Your Track
        </CardTitle>
        <p className="text-gray-400">
          Submit your music to STREAMCLAP for review. Include streaming links and social media for maximum exposure.
        </p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Track Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
              <Music className="w-5 h-5" />
              Track Information
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="artistName" className="text-white">
                  Artist Name *
                </Label>
                <Input
                  id="artistName"
                  value={formData.artistName}
                  onChange={(e) => handleInputChange('artistName', e.target.value)}
                  className="bg-gray-800 border-gray-600 text-white"
                  placeholder="Your artist name"
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="trackTitle" className="text-white">
                  Track Title *
                </Label>
                <Input
                  id="trackTitle"
                  value={formData.trackTitle}
                  onChange={(e) => handleInputChange('trackTitle', e.target.value)}
                  className="bg-gray-800 border-gray-600 text-white"
                  placeholder="Your track title"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="genre" className="text-white">
                  Genre *
                </Label>
                <Select onValueChange={(value) => handleInputChange('genre', value)} value={formData.genre}>
                  <SelectTrigger className="bg-gray-800 border-gray-600 text-white">
                    <SelectValue placeholder="Select genre" />
                  </SelectTrigger>
                  <SelectContent>
                    {GENRES.map(genre => (
                      <SelectItem key={genre} value={genre}>
                        {genre}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="duration" className="text-white">
                  Duration (mm:ss or seconds)
                </Label>
                <Input
                  id="duration"
                  value={formData.durationSecs ? 
                    formData.durationSecs < 60 ? 
                      formData.durationSecs.toString() : 
                      `${Math.floor(formData.durationSecs / 60)}:${(formData.durationSecs % 60).toString().padStart(2, '0')}`
                    : ''
                  }
                  onChange={(e) => handleInputChange('durationSecs', parseDuration(e.target.value))}
                  className="bg-gray-800 border-gray-600 text-white"
                  placeholder="3:45 or 225"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="description" className="text-white">
                Description
              </Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                className="bg-gray-800 border-gray-600 text-white"
                placeholder="Tell us about your track..."
                rows={3}
              />
            </div>
          </div>

          <Separator className="bg-gray-700" />

          {/* Music Platform Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
              <LinkIcon className="w-5 h-5" />
              Music Platform Links
            </h3>
            <p className="text-gray-400 text-sm">
              Provide at least one streaming link or upload a file
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="soundcloudUrl" className="text-white">
                  SoundCloud URL
                </Label>
                <Input
                  id="soundcloudUrl"
                  value={formData.soundcloudUrl}
                  onChange={(e) => handleInputChange('soundcloudUrl', e.target.value)}
                  className="bg-gray-800 border-gray-600 text-white"
                  placeholder="https://soundcloud.com/..."
                />
              </div>
              
              <div>
                <Label htmlFor="spotifyUrl" className="text-white">
                  Spotify URL
                </Label>
                <Input
                  id="spotifyUrl"
                  value={formData.spotifyUrl}
                  onChange={(e) => handleInputChange('spotifyUrl', e.target.value)}
                  className="bg-gray-800 border-gray-600 text-white"
                  placeholder="https://open.spotify.com/..."
                />
              </div>
              
              <div>
                <Label htmlFor="youtubeUrl" className="text-white">
                  YouTube URL
                </Label>
                <Input
                  id="youtubeUrl"
                  value={formData.youtubeUrl}
                  onChange={(e) => handleInputChange('youtubeUrl', e.target.value)}
                  className="bg-gray-800 border-gray-600 text-white"
                  placeholder="https://youtube.com/..."
                />
              </div>
              
              <div>
                <Label htmlFor="appleMusicUrl" className="text-white">
                  Apple Music URL
                </Label>
                <Input
                  id="appleMusicUrl"
                  value={formData.appleMusicUrl}
                  onChange={(e) => handleInputChange('appleMusicUrl', e.target.value)}
                  className="bg-gray-800 border-gray-600 text-white"
                  placeholder="https://music.apple.com/..."
                />
              </div>
              
              <div>
                <Label htmlFor="bandcampUrl" className="text-white">
                  Bandcamp URL
                </Label>
                <Input
                  id="bandcampUrl"
                  value={formData.bandcampUrl}
                  onChange={(e) => handleInputChange('bandcampUrl', e.target.value)}
                  className="bg-gray-800 border-gray-600 text-white"
                  placeholder="https://artist.bandcamp.com/..."
                />
              </div>
              
              <div>
                <Label htmlFor="otherUrl" className="text-white">
                  Other Music URL
                </Label>
                <Input
                  id="otherUrl"
                  value={formData.otherUrl}
                  onChange={(e) => handleInputChange('otherUrl', e.target.value)}
                  className="bg-gray-800 border-gray-600 text-white"
                  placeholder="Any other music platform..."
                />
              </div>
            </div>
          </div>

          <Separator className="bg-gray-700" />

          {/* Social Media Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
              <Hash className="w-5 h-5" />
              Social Media & Promotion
            </h3>
            <p className="text-gray-400 text-sm">
              Help promote your music by providing your social media links
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="twitterUrl" className="text-white">
                  Twitter/X URL
                </Label>
                <Input
                  id="twitterUrl"
                  value={formData.twitterUrl}
                  onChange={(e) => handleInputChange('twitterUrl', e.target.value)}
                  className="bg-gray-800 border-gray-600 text-white"
                  placeholder="https://twitter.com/..."
                />
              </div>
              
              <div>
                <Label htmlFor="instagramUrl" className="text-white">
                  Instagram URL
                </Label>
                <Input
                  id="instagramUrl"
                  value={formData.instagramUrl}
                  onChange={(e) => handleInputChange('instagramUrl', e.target.value)}
                  className="bg-gray-800 border-gray-600 text-white"
                  placeholder="https://instagram.com/..."
                />
              </div>
              
              <div>
                <Label htmlFor="tiktokUrl" className="text-white">
                  TikTok URL
                </Label>
                <Input
                  id="tiktokUrl"
                  value={formData.tiktokUrl}
                  onChange={(e) => handleInputChange('tiktokUrl', e.target.value)}
                  className="bg-gray-800 border-gray-600 text-white"
                  placeholder="https://tiktok.com/@..."
                />
              </div>
              
              <div>
                <Label htmlFor="websiteUrl" className="text-white">
                  Website URL
                </Label>
                <Input
                  id="websiteUrl"
                  value={formData.websiteUrl}
                  onChange={(e) => handleInputChange('websiteUrl', e.target.value)}
                  className="bg-gray-800 border-gray-600 text-white"
                  placeholder="https://yourwebsite.com"
                />
              </div>
            </div>
          </div>

          <Separator className="bg-gray-700" />

          {/* File Upload */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
              <Upload className="w-5 h-5" />
              Direct File Upload
            </h3>
            <p className="text-gray-400 text-sm">
              Upload an audio file directly (optional if you provided streaming links)
            </p>
            
            <div>
              <Label htmlFor="fileUrl" className="text-white">
                File URL (if already hosted)
              </Label>
              <Input
                id="fileUrl"
                value={formData.fileUrl}
                onChange={(e) => handleInputChange('fileUrl', e.target.value)}
                className="bg-gray-800 border-gray-600 text-white"
                placeholder="https://your-file-host.com/track.mp3"
              />
            </div>
          </div>

          {/* Submit Button */}
          <Button 
            type="submit" 
            className="w-full bg-purple-600 hover:bg-purple-700 text-white"
            disabled={!connected || isSubmitting}
          >
            {isSubmitting ? 'Submitting...' : connected ? 'Submit Track' : 'Connecting...'}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}