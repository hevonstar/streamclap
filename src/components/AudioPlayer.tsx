'use client'

import { useState, useRef, useEffect } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import { Badge } from '@/components/ui/badge'
import { Play, Pause, SkipForward, Volume2, ExternalLink } from 'lucide-react'
import type { Submission, PlayerState, QueueEntry } from '../spacetime_module_bindings'

interface AudioPlayerProps {
  currentSubmission: Submission | null
  playerState: PlayerState | null
  queue: ReadonlyMap<string, QueueEntry>
  submissions: ReadonlyMap<string, Submission>
  isReviewer: boolean
  onPlayNext: () => void
  onSkip: () => void
  onRequestSkip: (submissionId: bigint) => void
}

export function AudioPlayer({
  currentSubmission,
  playerState,
  queue,
  submissions,
  isReviewer,
  onPlayNext,
  onSkip,
  onRequestSkip
}: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.7)
  const audioRef = useRef<HTMLAudioElement>(null)

  // Get audio source from submission
  const getAudioSource = (submission: Submission): string => {
    // Prioritize direct file upload, then streaming services
    if (submission.fileUrl) return submission.fileUrl
    if (submission.soundcloudUrl) return submission.soundcloudUrl
    if (submission.youtubeUrl) return submission.youtubeUrl
    if (submission.spotifyUrl) return submission.spotifyUrl
    return ''
  }

  // Update audio element when submission changes
  useEffect(() => {
    if (!currentSubmission || !audioRef.current) return

    const audioSrc = getAudioSource(currentSubmission)
    if (audioSrc && audioSrc !== audioRef.current.src) {
      audioRef.current.src = audioSrc
      audioRef.current.load()
    }
  }, [currentSubmission])

  // Sync play state with player state
  useEffect(() => {
    if (!audioRef.current || !playerState) return

    const shouldPlay = playerState.playbackStatus.tag === 'Playing'
    setIsPlaying(shouldPlay)

    if (shouldPlay && audioRef.current.paused) {
      audioRef.current.play().catch(console.error)
    } else if (!shouldPlay && !audioRef.current.paused) {
      audioRef.current.pause()
    }
  }, [playerState])

  // Audio event handlers
  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime)
    }
  }

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration)
    }
  }

  const handleEnded = () => {
    if (isReviewer) {
      onPlayNext()
    }
  }

  const handlePlayPause = () => {
    if (!audioRef.current) return

    if (isPlaying) {
      audioRef.current.pause()
    } else {
      audioRef.current.play().catch(console.error)
    }
  }

  const handleSeek = (newTime: number[]) => {
    if (audioRef.current) {
      audioRef.current.currentTime = newTime[0]
      setCurrentTime(newTime[0])
    }
  }

  const handleVolumeChange = (newVolume: number[]) => {
    const vol = newVolume[0]
    setVolume(vol)
    if (audioRef.current) {
      audioRef.current.volume = vol
    }
  }

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  // Get next few tracks in queue
  const getUpNext = (): Submission[] => {
    const queuedEntries = Array.from(queue.values())
      .filter(entry => entry.status.tag === 'Queued')
      .sort((a, b) => {
        if (a.priority !== b.priority) return b.priority - a.priority
        return Number(a.positionId - b.positionId)
      })
      .slice(0, 3)

    return queuedEntries
      .map(entry => submissions.get(entry.submissionId.toString()))
      .filter((submission): submission is Submission => !!submission)
  }

  const upNext = getUpNext()

  const getSocialLinks = (submission: Submission) => {
    const links: { platform: string; url: string; color: string }[] = []
    
    if (submission.spotifyUrl) links.push({ platform: 'Spotify', url: submission.spotifyUrl, color: 'bg-green-500' })
    if (submission.soundcloudUrl) links.push({ platform: 'SoundCloud', url: submission.soundcloudUrl, color: 'bg-orange-500' })
    if (submission.youtubeUrl) links.push({ platform: 'YouTube', url: submission.youtubeUrl, color: 'bg-red-500' })
    if (submission.appleMusicUrl) links.push({ platform: 'Apple Music', url: submission.appleMusicUrl, color: 'bg-gray-800' })
    if (submission.twitterUrl) links.push({ platform: 'Twitter', url: submission.twitterUrl, color: 'bg-blue-400' })
    if (submission.instagramUrl) links.push({ platform: 'Instagram', url: submission.instagramUrl, color: 'bg-pink-500' })
    if (submission.websiteUrl) links.push({ platform: 'Website', url: submission.websiteUrl, color: 'bg-purple-500' })

    return links
  }

  if (!currentSubmission) {
    return (
      <Card className="w-full bg-gray-900 border-gray-700">
        <CardContent className="p-6 text-center">
          <div className="text-gray-400 text-lg">No track currently playing</div>
          <div className="text-gray-500 text-sm mt-2">Queue is empty</div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="w-full space-y-4">
      {/* Hidden audio element */}
      <audio
        ref={audioRef}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={handleEnded}
        preload="metadata"
      />

      {/* Main Player Card */}
      <Card className="w-full bg-gradient-to-br from-purple-900 via-gray-900 to-blue-900 border-gray-700">
        <CardContent className="p-6">
          {/* Track Info */}
          <div className="text-center mb-6">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Badge variant="secondary" className="bg-purple-600">Now Playing</Badge>
              {currentSubmission.featured && (
                <Badge variant="secondary" className="bg-yellow-600">⭐ Featured</Badge>
              )}
            </div>
            <h2 className="text-2xl font-bold text-white mb-1">{currentSubmission.trackTitle}</h2>
            <p className="text-lg text-gray-300 mb-2">by {currentSubmission.artistName}</p>
            <p className="text-gray-400 text-sm">{currentSubmission.description}</p>
            <Badge variant="outline" className="mt-2">{currentSubmission.genre}</Badge>
          </div>

          {/* Social Links */}
          <div className="flex flex-wrap justify-center gap-2 mb-6">
            {getSocialLinks(currentSubmission).map((link, index) => (
              <a
                key={index}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`${link.color} hover:opacity-80 text-white px-3 py-1 rounded-full text-sm font-medium inline-flex items-center gap-1 transition-opacity`}
              >
                {link.platform}
                <ExternalLink className="w-3 h-3" />
              </a>
            ))}
          </div>

          {/* Progress Bar */}
          <div className="mb-4">
            <Slider
              value={[currentTime]}
              max={duration || 100}
              step={1}
              onValueChange={handleSeek}
              className="w-full"
            />
            <div className="flex justify-between text-sm text-gray-400 mt-1">
              <span>{formatTime(currentTime)}</span>
              <span>{duration ? formatTime(duration) : '--:--'}</span>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mb-4">
            <Button
              onClick={handlePlayPause}
              size="lg"
              className="rounded-full w-12 h-12 bg-white text-black hover:bg-gray-200"
            >
              {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-0.5" />}
            </Button>
            
            {isReviewer && (
              <>
                <Button onClick={onSkip} size="lg" variant="outline">
                  Skip
                </Button>
                <Button onClick={onPlayNext} size="lg" variant="outline">
                  <SkipForward className="w-5 h-5" />
                </Button>
              </>
            )}

            {!isReviewer && (
              <Button 
                onClick={() => onRequestSkip(currentSubmission.submissionId)}
                variant="outline"
                size="lg"
              >
                Request Skip ($2.99)
              </Button>
            )}
          </div>

          {/* Volume Control */}
          <div className="flex items-center gap-3 justify-center">
            <Volume2 className="w-5 h-5 text-gray-400" />
            <Slider
              value={[volume]}
              max={1}
              step={0.01}
              onValueChange={handleVolumeChange}
              className="w-24"
            />
          </div>
        </CardContent>
      </Card>

      {/* Up Next */}
      {upNext.length > 0 && (
        <Card className="w-full bg-gray-900 border-gray-700">
          <CardContent className="p-4">
            <h3 className="text-lg font-semibold text-white mb-3">Up Next</h3>
            <div className="space-y-2">
              {upNext.map((submission, index) => (
                <div key={submission.submissionId.toString()} className="flex items-center gap-3 text-sm">
                  <div className="w-6 h-6 rounded-full bg-gray-700 flex items-center justify-center text-gray-300">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <div className="text-white font-medium">{submission.trackTitle}</div>
                    <div className="text-gray-400">{submission.artistName}</div>
                  </div>
                  <Badge variant="outline" className="text-xs">{submission.genre}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}