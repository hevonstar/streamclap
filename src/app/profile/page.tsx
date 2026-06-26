'use client'

import { useState } from 'react'
import { Navigation } from '@/components/Navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  User, 
  Music, 
  Film, 
  Palette, 
  Gamepad2, 
  ExternalLink,
  Settings,
  ShoppingBag,
  Upload,
  Edit,
  Plus,
  Disc3
} from 'lucide-react'
import { WalletConnect } from '@/components/WalletConnect'
import { useWallet } from '@solana/wallet-adapter-react'

const ARTIST_TYPES = [
  { value: 'musician', label: 'Musician', icon: Music },
  { value: 'filmmaker', label: 'Filmmaker', icon: Film },
  { value: 'digital-artist', label: 'Digital Artist', icon: Palette },
  { value: 'game-dev', label: 'Game Developer', icon: Gamepad2 },
  { value: 'mixer', label: 'Mixing Engineer', icon: Settings },
  { value: 'mastering', label: 'Mastering Engineer', icon: Settings },
]

const DEMO_PROFILE = {
  displayName: 'CreativeArtist',
  bio: 'Multi-disciplinary creator specializing in music production and digital art. Based in Los Angeles.',
  artistType: 'musician',
  socialLinks: {
    twitter: 'https://twitter.com',
    instagram: 'https://instagram.com',
    website: 'https://example.com',
  },
  stats: {
    followers: 1247,
    following: 389,
    items: 42,
    sales: 156,
  },
}

const DEMO_ITEMS = [
  { id: '1', title: 'Midnight Vibes', type: 'music', plays: 2847, likes: 193 },
  { id: '2', title: 'Urban Canvas', type: 'art', plays: 1523, likes: 87 },
  { id: '3', title: 'Neon Dreams', type: 'film', plays: 4201, likes: 312 },
]

export default function ProfilePage() {
  const { connected, publicKey } = useWallet()
  const [isEditing, setIsEditing] = useState(false)
  const [profile, setProfile] = useState(DEMO_PROFILE)

  const shortAddress = publicKey?.toBase58()
    ? `${publicKey.toBase58().slice(0, 4)}...${publicKey.toBase58().slice(-4)}`
    : ''

  if (!connected) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <User className="w-20 h-20 text-gray-600 mx-auto mb-6" />
          <h1 className="text-3xl font-bold text-white mb-4">Your Profile</h1>
          <p className="text-gray-400 mb-8">Connect your wallet to create or view your artist profile</p>
          <WalletConnect />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Header */}
        <Card className="bg-gray-900/50 border-white/5 mb-8">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row items-start gap-6">
              {/* Avatar */}
              <div className="w-24 h-24 rounded-full bg-brand-600 flex items-center justify-center text-white text-3xl font-bold border-4 border-brand-400/30">
                {profile.displayName[0]}
              </div>

              {/* Info */}
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-2xl font-bold text-white">{profile.displayName}</h1>
                  <Badge className="bg-brand-600/20 text-brand-400">
                    <Music className="w-3 h-3 mr-1" />
                    Musician
                  </Badge>
                </div>
                <p className="text-gray-400 mb-1">{shortAddress}</p>
                <p className="text-gray-300 max-w-xl">{profile.bio}</p>

                {/* Stats */}
                <div className="flex items-center gap-8 mt-4">
                  <div className="text-center">
                    <div className="text-xl font-bold text-white">{profile.stats.followers}</div>
                    <div className="text-gray-500 text-sm">Followers</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-bold text-white">{profile.stats.following}</div>
                    <div className="text-gray-500 text-sm">Following</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-bold text-white">{profile.stats.items}</div>
                    <div className="text-gray-500 text-sm">Items</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-bold text-brand-400">{profile.stats.sales}</div>
                    <div className="text-gray-500 text-sm">Sales</div>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <Button variant="outline" className="border-white/10 text-gray-400" onClick={() => setIsEditing(!isEditing)}>
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Profile
                </Button>
                <Button className="bg-brand-600 hover:bg-brand-700 text-white">
                  <Plus className="w-4 h-4 mr-2" />
                  New Item
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Edit Profile Form */}
        {isEditing && (
          <Card className="bg-gray-900/50 border-white/5 mb-8">
            <CardHeader>
              <CardTitle className="text-white">Edit Profile</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-400 mb-1 block">Display Name</label>
                  <Input 
                    value={profile.displayName}
                    onChange={(e) => setProfile({...profile, displayName: e.target.value})}
                    className="bg-gray-800 border-white/10 text-white"
                  />
                </div>
                <div>
                  <label className="text-sm text-gray-400 mb-1 block">Artist Type</label>
                  <div className="flex flex-wrap gap-2">
                    {ARTIST_TYPES.map((type) => (
                      <Button
                        key={type.value}
                        variant={profile.artistType === type.value ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setProfile({...profile, artistType: type.value})}
                        className={
                          profile.artistType === type.value
                            ? 'bg-brand-600 text-white'
                            : 'border-white/10 text-gray-400'
                        }
                      >
                        <type.icon className="w-3 h-3 mr-1" />
                        {type.label}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
              <div>
                <label className="text-sm text-gray-400 mb-1 block">Bio</label>
                <Textarea
                  value={profile.bio}
                  onChange={(e) => setProfile({...profile, bio: e.target.value})}
                  className="bg-gray-800 border-white/10 text-white"
                  rows={3}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-sm text-gray-400 mb-1 block">Twitter/X</label>
                  <Input
                    value={profile.socialLinks.twitter}
                    onChange={(e) => setProfile({...profile, socialLinks: {...profile.socialLinks, twitter: e.target.value}})}
                    className="bg-gray-800 border-white/10 text-white"
                    placeholder="https://twitter.com/..."
                  />
                </div>
                <div>
                  <label className="text-sm text-gray-400 mb-1 block">Instagram</label>
                  <Input
                    value={profile.socialLinks.instagram}
                    onChange={(e) => setProfile({...profile, socialLinks: {...profile.socialLinks, instagram: e.target.value}})}
                    className="bg-gray-800 border-white/10 text-white"
                    placeholder="https://instagram.com/..."
                  />
                </div>
                <div>
                  <label className="text-sm text-gray-400 mb-1 block">Website</label>
                  <Input
                    value={profile.socialLinks.website}
                    onChange={(e) => setProfile({...profile, socialLinks: {...profile.socialLinks, website: e.target.value}})}
                    className="bg-gray-800 border-white/10 text-white"
                    placeholder="https://yourwebsite.com"
                  />
                </div>
              </div>
              <div className="flex gap-2 justify-end">
                <Button variant="outline" onClick={() => setIsEditing(false)} className="border-white/10 text-gray-400">
                  Cancel
                </Button>
                <Button className="bg-brand-600 hover:bg-brand-700 text-white">
                  Save Changes
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Content Tabs */}
        <Tabs defaultValue="items" className="w-full">
          <TabsList className="bg-gray-900 border-white/5 mb-6">
            <TabsTrigger value="items" className="data-[state=active]:bg-brand-600">
              <Music className="w-4 h-4 mr-2" />
              Items
            </TabsTrigger>
            <TabsTrigger value="store" className="data-[state=active]:bg-brand-600">
              <ShoppingBag className="w-4 h-4 mr-2" />
              Store
            </TabsTrigger>
            <TabsTrigger value="upload" className="data-[state=active]:bg-brand-600">
              <Upload className="w-4 h-4 mr-2" />
              Upload
            </TabsTrigger>
          </TabsList>

          <TabsContent value="items">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {DEMO_ITEMS.map((item) => (
                <Card key={item.id} className="bg-gray-900/50 border-white/5 hover:border-white/20 transition-all">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg bg-brand-600/20 flex items-center justify-center">
                        <Music className="w-6 h-6 text-brand-400" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-white font-medium">{item.title}</h3>
                        <p className="text-gray-500 text-sm capitalize">{item.type}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-white text-sm">{item.plays.toLocaleString()} plays</div>
                        <div className="text-gray-500 text-xs">{item.likes} likes</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="store">
            <Card className="bg-gray-900/50 border-white/5">
              <CardContent className="p-12 text-center">
                <ShoppingBag className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <h3 className="text-white text-lg font-semibold mb-2">Your Store</h3>
                <p className="text-gray-400 mb-4">List your products for sale in the marketplace</p>
                <Button className="bg-brand-600 hover:bg-brand-700 text-white">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Product
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="upload">
            <Card className="bg-gray-900/50 border-white/5">
              <CardContent className="p-8 space-y-6">
                <h3 className="text-white text-lg font-semibold flex items-center gap-2">
                  <Upload className="w-5 h-5" />
                  Upload New Content
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-gray-400 mb-1 block">Title</label>
                    <Input className="bg-gray-800 border-white/10 text-white" placeholder="Track/Item title" />
                  </div>
                  <div>
                    <label className="text-sm text-gray-400 mb-1 block">Category</label>
                    <div className="flex flex-wrap gap-2">
                      {ARTIST_TYPES.map((type) => (
                        <Button key={type.value} variant="outline" size="sm" className="border-white/10 text-gray-400">
                          <type.icon className="w-3 h-3 mr-1" />
                          {type.label}
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="text-sm text-gray-400 mb-1 block">Description</label>
                  <Textarea className="bg-gray-800 border-white/10 text-white" rows={3} placeholder="Describe your content..." />
                </div>

                <div className="border-2 border-dashed border-white/10 rounded-lg p-12 text-center">
                  <Upload className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-400 mb-2">Drag & drop files here or click to browse</p>
                  <p className="text-gray-600 text-sm">MP3, WAV, PNG, JPG, MP4 up to 100MB</p>
                  <Button variant="outline" className="mt-4 border-white/10 text-gray-400">
                    Choose Files
                  </Button>
                </div>

                <div className="flex justify-end">
                  <Button className="bg-brand-600 hover:bg-brand-700 text-white">
                    <Upload className="w-4 h-4 mr-2" />
                    Upload Content
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
