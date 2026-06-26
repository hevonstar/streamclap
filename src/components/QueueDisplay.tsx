'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { 
  Clock, 
  Play, 
  Star, 
  ExternalLink, 
  Music,
  Users,
  CheckCircle,
  XCircle,
  Pause
} from 'lucide-react'
import type { Submission, QueueEntry, SubmissionStatus } from '../spacetime_module_bindings'

interface QueueDisplayProps {
  submissions: ReadonlyMap<string, Submission>
  queue: ReadonlyMap<string, QueueEntry>
  isReviewer: boolean
  onAcceptSubmission: (submissionId: bigint, priority: number) => void
  onFeatureSpotlight: (submissionId: bigint, message: string) => void
}

export function QueueDisplay({
  submissions,
  queue,
  isReviewer,
  onAcceptSubmission,
  onFeatureSpotlight
}: QueueDisplayProps) {
  // Helper function to get submissions by status
  const getSubmissionsByStatus = (status: SubmissionStatus['tag']): Submission[] => {
    return Array.from(submissions.values())
      .filter(sub => sub.status.tag === status)
      .sort((a, b) => a.uploadedAt.toDate().getTime() - b.uploadedAt.toDate().getTime())
  }

  // Helper function to get queued submissions with their queue info
  const getQueuedSubmissions = (): Array<{submission: Submission, queueEntry: QueueEntry}> => {
    const queuedEntries = Array.from(queue.values())
      .filter(entry => entry.status.tag === 'Queued')
      .sort((a, b) => {
        // Sort by priority (higher first), then by position ID (earlier first)
        if (a.priority !== b.priority) return b.priority - a.priority
        return Number(a.positionId - b.positionId)
      })

    return queuedEntries
      .map(entry => {
        const submission = submissions.get(entry.submissionId.toString())
        return submission ? { submission, queueEntry: entry } : null
      })
      .filter((item): item is {submission: Submission, queueEntry: QueueEntry} => !!item)
  }

  // Helper function to get played submissions
  const getPlayedSubmissions = (): Submission[] => {
    return Array.from(submissions.values())
      .filter(sub => sub.status.tag === 'Played')
      .sort((a, b) => b.uploadedAt.toDate().getTime() - a.uploadedAt.toDate().getTime())
      .slice(0, 10) // Show only last 10 played
  }

  const formatTime = (timestamp: any): string => {
    return new Date(timestamp.toDate()).toLocaleString()
  }

  const formatDuration = (seconds: number): string => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const getSocialLinks = (submission: Submission) => {
    const links = []
    if (submission.spotifyUrl) links.push({ name: 'Spotify', url: submission.spotifyUrl, color: 'bg-green-500' })
    if (submission.soundcloudUrl) links.push({ name: 'SoundCloud', url: submission.soundcloudUrl, color: 'bg-orange-500' })
    if (submission.youtubeUrl) links.push({ name: 'YouTube', url: submission.youtubeUrl, color: 'bg-red-500' })
    if (submission.twitterUrl) links.push({ name: 'Twitter', url: submission.twitterUrl, color: 'bg-blue-400' })
    if (submission.instagramUrl) links.push({ name: 'Instagram', url: submission.instagramUrl, color: 'bg-pink-500' })
    return links.slice(0, 3) // Limit to 3 links for display
  }

  const pendingSubmissions = getSubmissionsByStatus('Pending')
  const queuedSubmissions = getQueuedSubmissions()
  const playedSubmissions = getPlayedSubmissions()
  const currentlyPlaying = getSubmissionsByStatus('CurrentlyPlaying')[0]

  return (
    <div className="space-y-6">
      {/* Currently Playing */}
      {currentlyPlaying && (
        <Card className="bg-gradient-to-r from-purple-900 to-blue-900 border-purple-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Play className="w-6 h-6" />
              Currently Playing
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-black/30 rounded-lg p-4">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-xl font-bold text-white">{currentlyPlaying.trackTitle}</h3>
                  <p className="text-purple-200">by {currentlyPlaying.artistName}</p>
                  <Badge variant="secondary" className="mt-1">{currentlyPlaying.genre}</Badge>
                </div>
                {currentlyPlaying.featured && (
                  <Badge className="bg-yellow-600">⭐ Featured</Badge>
                )}
              </div>
              
              {currentlyPlaying.description && (
                <p className="text-purple-100 text-sm mb-3">{currentlyPlaying.description}</p>
              )}

              <div className="flex flex-wrap gap-2">
                {getSocialLinks(currentlyPlaying).map((link, index) => (
                  <a
                    key={index}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${link.color} hover:opacity-80 text-white px-2 py-1 rounded text-xs inline-flex items-center gap-1`}
                  >
                    {link.name}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Pending Submissions (Reviewer Only) */}
      {isReviewer && pendingSubmissions.length > 0 && (
        <Card className="bg-yellow-900 border-yellow-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Clock className="w-6 h-6" />
              Pending Review ({pendingSubmissions.length})
            </CardTitle>
            <p className="text-yellow-200 text-sm">
              New submissions waiting for review
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            {pendingSubmissions.slice(0, 5).map((submission) => (
              <div key={submission.submissionId.toString()} className="bg-yellow-800/30 rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h4 className="font-semibold text-white">{submission.trackTitle}</h4>
                    <p className="text-yellow-200 text-sm">by {submission.artistName}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="outline" className="text-xs">{submission.genre}</Badge>
                      {submission.durationSecs > 0 && (
                        <Badge variant="outline" className="text-xs">
                          {formatDuration(submission.durationSecs)}
                        </Badge>
                      )}
                      <span className="text-yellow-300 text-xs">
                        Submitted: {formatTime(submission.uploadedAt)}
                      </span>
                    </div>
                  </div>
                </div>

                {submission.description && (
                  <p className="text-yellow-100 text-sm mb-3">{submission.description}</p>
                )}

                <div className="flex items-center justify-between">
                  <div className="flex gap-2">
                    {getSocialLinks(submission).map((link, index) => (
                      <a
                        key={index}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${link.color} hover:opacity-80 text-white px-2 py-1 rounded text-xs inline-flex items-center gap-1`}
                      >
                        {link.name}
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      onClick={() => onAcceptSubmission(submission.submissionId, 10)}
                      className="bg-green-600 hover:bg-green-700"
                    >
                      <CheckCircle className="w-4 h-4 mr-1" />
                      Accept
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => onFeatureSpotlight(submission.submissionId, 'Amazing track!')}
                      className="border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black"
                    >
                      <Star className="w-4 h-4 mr-1" />
                      Spotlight
                    </Button>
                  </div>
                </div>
              </div>
            ))}
            {pendingSubmissions.length > 5 && (
              <p className="text-yellow-300 text-sm text-center">
                +{pendingSubmissions.length - 5} more pending submissions
              </p>
            )}
          </CardContent>
        </Card>
      )}

      {/* Queue */}
      <Card className="bg-gray-900 border-gray-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Music className="w-6 h-6" />
            Up Next ({queuedSubmissions.length})
          </CardTitle>
          <p className="text-gray-400 text-sm">
            Tracks queued for playback in priority order
          </p>
        </CardHeader>
        <CardContent>
          {queuedSubmissions.length === 0 ? (
            <div className="text-center py-8 text-gray-400">
              <Music className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>Queue is empty</p>
              <p className="text-sm">Waiting for submissions to be added</p>
            </div>
          ) : (
            <div className="space-y-3">
              {queuedSubmissions.slice(0, 10).map(({ submission, queueEntry }, index) => (
                <div key={queueEntry.positionId.toString()} className="flex items-center gap-4 p-3 bg-gray-800 rounded-lg">
                  <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center text-white font-semibold text-sm">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-white">{submission.trackTitle}</h4>
                    <p className="text-gray-400 text-sm">by {submission.artistName}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="outline" className="text-xs">{submission.genre}</Badge>
                      {submission.featured && (
                        <Badge className="bg-yellow-600 text-xs">⭐ Featured</Badge>
                      )}
                      {queueEntry.priority > 0 && (
                        <Badge variant="secondary" className="text-xs">
                          Priority: {queueEntry.priority}
                        </Badge>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-1">
                    {getSocialLinks(submission).slice(0, 2).map((link, linkIndex) => (
                      <a
                        key={linkIndex}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${link.color} hover:opacity-80 text-white p-1 rounded text-xs`}
                      >
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ))}
                  </div>
                </div>
              ))}
              {queuedSubmissions.length > 10 && (
                <p className="text-gray-400 text-sm text-center">
                  +{queuedSubmissions.length - 10} more tracks in queue
                </p>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Recently Played */}
      {playedSubmissions.length > 0 && (
        <Card className="bg-gray-900 border-gray-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <CheckCircle className="w-6 h-6" />
              Recently Played
            </CardTitle>
            <p className="text-gray-400 text-sm">
              Recently reviewed tracks
            </p>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {playedSubmissions.map((submission) => (
                <div key={submission.submissionId.toString()} className="flex items-center justify-between p-3 bg-gray-800 rounded-lg opacity-75">
                  <div className="flex-1">
                    <h4 className="font-medium text-white">{submission.trackTitle}</h4>
                    <p className="text-gray-400 text-sm">by {submission.artistName}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="outline" className="text-xs">{submission.genre}</Badge>
                      {submission.featured && (
                        <Badge className="bg-yellow-600 text-xs">⭐ Featured</Badge>
                      )}
                      {submission.skipCount > 0 && (
                        <Badge variant="destructive" className="text-xs">
                          Skipped: {submission.skipCount}x
                        </Badge>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-1">
                    {getSocialLinks(submission).slice(0, 2).map((link, linkIndex) => (
                      <a
                        key={linkIndex}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${link.color} hover:opacity-80 text-white p-1 rounded text-xs`}
                      >
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Stats */}
      <Card className="bg-gray-900 border-gray-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Users className="w-6 h-6" />
            Platform Stats
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-400">
                {pendingSubmissions.length}
              </div>
              <div className="text-gray-400 text-sm">Pending</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-400">
                {queuedSubmissions.length}
              </div>
              <div className="text-gray-400 text-sm">Queued</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-400">
                {playedSubmissions.length}
              </div>
              <div className="text-gray-400 text-sm">Played</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-400">
                {Array.from(submissions.values()).filter(s => s.featured).length}
              </div>
              <div className="text-gray-400 text-sm">Featured</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}