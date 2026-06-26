'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Star, ExternalLink, Music, Crown, Award } from 'lucide-react'
import type { Spotlight, Submission } from '../spacetime_module_bindings'

interface SpotlightSectionProps {
  spotlights: ReadonlyMap<string, Spotlight>
  submissions: ReadonlyMap<string, Submission>
  isReviewer: boolean
  onFeatureSpotlight: (submissionId: bigint, message: string) => void
}

export function SpotlightSection({
  spotlights,
  submissions,
  isReviewer,
  onFeatureSpotlight
}: SpotlightSectionProps) {
  // Get active spotlights with their submissions
  const getSpotlightedTracks = () => {
    return Array.from(spotlights.values())
      .filter(spotlight => spotlight.active)
      .map(spotlight => {
        const submission = submissions.get(spotlight.submissionId.toString())
        return submission ? { spotlight, submission } : null
      })
      .filter((item): item is {spotlight: Spotlight, submission: Submission} => !!item)
      .sort((a, b) => b.spotlight.featuredAt.toDate().getTime() - a.spotlight.featuredAt.toDate().getTime())
  }

  const formatTime = (timestamp: any): string => {
    return new Date(timestamp.toDate()).toLocaleString()
  }

  const getSocialLinks = (submission: Submission) => {
    const links = []
    if (submission.spotifyUrl) links.push({ name: 'Spotify', url: submission.spotifyUrl, color: 'bg-green-500' })
    if (submission.soundcloudUrl) links.push({ name: 'SoundCloud', url: submission.soundcloudUrl, color: 'bg-orange-500' })
    if (submission.youtubeUrl) links.push({ name: 'YouTube', url: submission.youtubeUrl, color: 'bg-red-500' })
    if (submission.appleMusicUrl) links.push({ name: 'Apple Music', url: submission.appleMusicUrl, color: 'bg-gray-800' })
    if (submission.twitterUrl) links.push({ name: 'Twitter', url: submission.twitterUrl, color: 'bg-blue-400' })
    if (submission.instagramUrl) links.push({ name: 'Instagram', url: submission.instagramUrl, color: 'bg-pink-500' })
    if (submission.websiteUrl) links.push({ name: 'Website', url: submission.websiteUrl, color: 'bg-purple-500' })
    return links
  }

  const spotlightedTracks = getSpotlightedTracks()

  if (spotlightedTracks.length === 0) {
    return (
      <Card className="bg-gradient-to-br from-yellow-900 via-orange-900 to-red-900 border-yellow-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Crown className="w-6 h-6 text-yellow-400" />
            Spotlight
          </CardTitle>
          <p className="text-yellow-200 text-sm">
            Featured tracks chosen by STREAMCLAP reviewers
          </p>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <Star className="w-16 h-16 mx-auto mb-4 text-yellow-400 opacity-50" />
            <h3 className="text-xl font-semibold text-yellow-100 mb-2">No Featured Tracks Yet</h3>
            <p className="text-yellow-200">
              Stay tuned for amazing tracks that catch our reviewers' attention!
            </p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <Card className="bg-gradient-to-r from-yellow-900 to-orange-900 border-yellow-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2 text-2xl">
            <Crown className="w-8 h-8 text-yellow-400" />
            STREAMCLAP Spotlight
          </CardTitle>
          <p className="text-yellow-200">
            Exceptional tracks hand-picked by our reviewers for their quality, creativity, and impact
          </p>
        </CardHeader>
      </Card>

      {/* Featured Tracks Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {spotlightedTracks.map(({ spotlight, submission }, index) => (
          <Card 
            key={spotlight.spotlightId.toString()} 
            className={`relative overflow-hidden border-2 ${
              index === 0 
                ? 'bg-gradient-to-br from-yellow-900 via-amber-900 to-orange-900 border-yellow-400' 
                : 'bg-gradient-to-br from-purple-900 via-pink-900 to-red-900 border-purple-400'
            }`}
          >
            {/* Featured Badge */}
            <div className="absolute top-4 right-4 z-10">
              <Badge className={`${index === 0 ? 'bg-yellow-500' : 'bg-purple-500'} text-black font-bold`}>
                {index === 0 ? (
                  <>
                    <Crown className="w-4 h-4 mr-1" />
                    #1 SPOTLIGHT
                  </>
                ) : (
                  <>
                    <Award className="w-4 h-4 mr-1" />
                    FEATURED
                  </>
                )}
              </Badge>
            </div>

            <CardContent className="p-6">
              {/* Track Information */}
              <div className="mb-4">
                <h3 className="text-2xl font-bold text-white mb-2 pr-24">
                  {submission.trackTitle}
                </h3>
                <p className="text-xl text-gray-200 mb-2">
                  by {submission.artistName}
                </p>
                <Badge variant="outline" className="mb-3">
                  {submission.genre}
                </Badge>
                
                {submission.description && (
                  <p className="text-gray-300 mb-4">
                    {submission.description}
                  </p>
                )}
              </div>

              {/* Reviewer Message */}
              {spotlight.message && (
                <div className="bg-black/30 rounded-lg p-4 mb-4">
                  <div className="flex items-start gap-2">
                    <Star className="w-5 h-5 text-yellow-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-yellow-100 font-medium mb-1">Reviewer's Choice:</p>
                      <p className="text-yellow-200 italic">"{spotlight.message}"</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Social Links */}
              <div className="flex flex-wrap gap-2 mb-4">
                {getSocialLinks(submission).map((link, linkIndex) => (
                  <a
                    key={linkIndex}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${link.color} hover:opacity-80 text-white px-3 py-2 rounded-lg text-sm font-medium inline-flex items-center gap-2 transition-all hover:scale-105`}
                  >
                    {link.name}
                    <ExternalLink className="w-4 h-4" />
                  </a>
                ))}
              </div>

              {/* Featured Date */}
              <div className="text-sm text-gray-300 mt-4">
                ⭐ Featured on {formatTime(spotlight.featuredAt)}
              </div>

              {/* Play Count & Stats */}
              <div className="flex items-center gap-4 mt-4 text-sm text-gray-300">
                {submission.skipCount > 0 && (
                  <div className="flex items-center gap-1">
                    <Music className="w-4 h-4" />
                    {submission.skipCount} skips
                  </div>
                )}
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-400" />
                  Spotlight Featured
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Spotlight Stats */}
      <Card className="bg-gray-900 border-gray-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Award className="w-6 h-6" />
            Spotlight Statistics
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-400 mb-1">
                {spotlightedTracks.length}
              </div>
              <div className="text-gray-400 text-sm">Featured Tracks</div>
            </div>
            
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-400 mb-1">
                {new Set(spotlightedTracks.map(({ submission }) => submission.artistName)).size}
              </div>
              <div className="text-gray-400 text-sm">Featured Artists</div>
            </div>
            
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-400 mb-1">
                {new Set(spotlightedTracks.map(({ submission }) => submission.genre)).size}
              </div>
              <div className="text-gray-400 text-sm">Genres Featured</div>
            </div>
            
            <div className="text-center">
              <div className="text-3xl font-bold text-green-400 mb-1">
                {spotlightedTracks.filter(({ spotlight }) => 
                  spotlight.featuredAt.toDate().getTime() > Date.now() - 7 * 24 * 60 * 60 * 1000
                ).length}
              </div>
              <div className="text-gray-400 text-sm">This Week</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Call to Action for Artists */}
      <Card className="bg-gradient-to-r from-purple-900 to-pink-900 border-purple-700">
        <CardContent className="p-6 text-center">
          <Star className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">
            Want to be featured in the Spotlight?
          </h3>
          <p className="text-purple-200 mb-4">
            Submit your best tracks and catch our reviewers' attention with exceptional music, 
            compelling descriptions, and active social media presence.
          </p>
          <div className="flex flex-wrap justify-center gap-2 text-sm text-purple-200">
            <span className="flex items-center gap-1">
              <Music className="w-4 h-4" />
              Quality music
            </span>
            <span className="flex items-center gap-1">
              <ExternalLink className="w-4 h-4" />
              Active social presence
            </span>
            <span className="flex items-center gap-1">
              <Star className="w-4 h-4" />
              Compelling story
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}