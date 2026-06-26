'use client'

import Link from 'next/link'
import { Disc3, Music, Film, Palette, Gamepad2, ShoppingBag, ArrowRight, Headphones, Mic2, Star, Zap, Wand2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Navigation } from '@/components/Navigation'

const categories = [
  { name: 'Music', icon: Music, color: 'from-purple-600 to-pink-600', count: '10K+' },
  { name: 'Film', icon: Film, color: 'from-blue-600 to-cyan-600', count: '2K+' },
  { name: 'Digital Art', icon: Palette, color: 'from-orange-600 to-red-600', count: '5K+' },
  { name: 'Games', icon: Gamepad2, color: 'from-green-600 to-emerald-600', count: '1K+' },
]

const features = [
  {
    icon: Headphones,
    title: 'TikTok-Style Feed',
    description: 'Swipe through music, art, and creative content from artists worldwide',
  },
  {
    icon: Wand2,
    title: 'AI Create Studio',
    description: 'Generate cover art, visuals, and promotional content with free AI tools',
  },
  {
    icon: ShoppingBag,
    title: 'Sell & Promote',
    description: 'List your beats, art, samples, and services directly on the platform',
  },
  {
    icon: Zap,
    title: 'Web3 Powered',
    description: 'Connect with Phantom or email login. Own your content on Solana.',
  },
  {
    icon: Star,
    title: 'Artist Profiles',
    description: 'Showcase your portfolio across music, film, games, and digital art',
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-900/50 via-background to-purple-900/30" />
        <div className="absolute top-20 left-1/4 w-72 h-72 bg-brand-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32">
          <div className="text-center">
            <Badge className="mb-6 bg-brand-600/20 text-brand-400 border-brand-600/30">
              <Zap className="w-3 h-3 mr-1" />
              Powered by Solana
            </Badge>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-brand-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                STREAMCLAP
              </span>
            </h1>

            <p className="text-xl sm:text-2xl text-gray-400 mb-4 max-w-3xl mx-auto">
              The Web3 platform for artists to showcase, sell, and promote their music, art, films, and digital creations.
            </p>

            <p className="text-gray-500 mb-8 max-w-2xl mx-auto">
              From beats to brushstrokes, films to game assets. Connect your wallet, mint your work, and reach a global audience.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/feed">
                <Button size="lg" className="bg-brand-600 hover:bg-brand-700 text-white px-8">
                  <Disc3 className="w-5 h-5 mr-2" />
                  Start Listening
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link href="/marketplace">
                <Button size="lg" variant="outline" className="border-white/10 text-white hover:bg-white/5 px-8">
                  <ShoppingBag className="w-5 h-5 mr-2" />
                  Browse Marketplace
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white text-center mb-4">Explore Categories</h2>
          <p className="text-gray-400 text-center mb-12">Find content across every creative medium</p>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.map((cat) => (
              <Link key={cat.name} href={`/feed?cat=${cat.name.toLowerCase().replace(' ', '')}`}>
                <Card className="bg-gray-900/50 border-white/5 hover:border-white/20 transition-all hover:scale-105 cursor-pointer group">
                  <CardContent className="p-6 text-center">
                    <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${cat.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                      <cat.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-white font-semibold mb-1">{cat.name}</h3>
                    <p className="text-gray-500 text-sm">{cat.count} items</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-gray-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white text-center mb-12">Built for Creators</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feat, i) => (
              <Card key={i} className="bg-gray-900/50 border-white/5">
                <CardContent className="p-6">
                  <feat.icon className="w-10 h-10 text-brand-400 mb-4" />
                  <h3 className="text-white font-semibold mb-2">{feat.title}</h3>
                  <p className="text-gray-400 text-sm">{feat.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white text-center mb-12">How It Works</h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-brand-600/20 flex items-center justify-center">
                <span className="text-2xl font-bold text-brand-400">1</span>
              </div>
              <h3 className="text-white font-semibold mb-2">Connect Wallet</h3>
              <p className="text-gray-400 text-sm">Connect Phantom, Solflare, or sign in with email via Web3Auth</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-brand-600/20 flex items-center justify-center">
                <span className="text-2xl font-bold text-brand-400">2</span>
              </div>
              <h3 className="text-white font-semibold mb-2">Create Profile</h3>
              <p className="text-gray-400 text-sm">Set up your artist profile and upload your creative work</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-brand-600/20 flex items-center justify-center">
                <span className="text-2xl font-bold text-brand-400">3</span>
              </div>
              <h3 className="text-white font-semibold mb-2">Earn & Grow</h3>
              <p className="text-gray-400 text-sm">Sell products, earn tips, get featured in the Spotlight</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t border-white/5">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Mic2 className="w-16 h-16 text-brand-400 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Start Creating?</h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Join thousands of artists already using STREAMCLAP to showcase their work, connect with fans, and earn from their creativity.
          </p>
          <Link href="/feed">
            <Button size="lg" className="bg-brand-600 hover:bg-brand-700 text-white px-12">
              Get Started Free
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Disc3 className="w-6 h-6 text-brand-500" />
              <span className="font-bold text-white">STREAMCLAP</span>
            </div>
            <div className="flex items-center gap-6 text-sm text-gray-500">
              <Link href="/legal/terms" className="hover:text-white transition-colors">Terms</Link>
              <Link href="/legal/privacy" className="hover:text-white transition-colors">Privacy</Link>
              <Link href="/legal/dmca" className="hover:text-white transition-colors">DMCA</Link>
            </div>
            <p className="text-gray-600 text-xs">&copy; 2026 STREAMCLAP. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
