'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui'
import { 
  Home, 
  Music, 
  ShoppingBag, 
  User, 
  Menu, 
  X,
  Disc3,
  Film,
  Palette,
  Gamepad2,
  Wand2
} from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/feed', label: 'Feed', icon: Music },
  { href: '/create', label: 'Create', icon: Wand2 },
  { href: '/marketplace', label: 'Marketplace', icon: ShoppingBag },
]

const artistCategories = [
  { href: '/feed?cat=music', label: 'Music', icon: Music },
  { href: '/feed?cat=film', label: 'Film', icon: Film },
  { href: '/feed?cat=art', label: 'Digital Art', icon: Palette },
  { href: '/feed?cat=games', label: 'Games', icon: Gamepad2 },
  { href: '/create', label: 'Create Studio', icon: Wand2 },
]

export function Navigation() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      {/* Desktop Top Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <Disc3 className="w-8 h-8 text-brand-500 group-hover:rotate-180 transition-transform duration-500" />
              <span className="text-xl font-bold bg-gradient-to-r from-brand-400 to-brand-600 bg-clip-text text-transparent">
                STREAMCLAP
              </span>
            </Link>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
                    pathname === item.href
                      ? "bg-brand-600/20 text-brand-400"
                      : "text-gray-400 hover:text-white hover:bg-white/5"
                  )}
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </Link>
              ))}
            </div>

            {/* Wallet + Profile */}
            <div className="flex items-center gap-3">
              <WalletMultiButton className="!bg-brand-600 hover:!bg-brand-700 !rounded-lg !h-10 !px-4 !text-sm" />
              <Link
                href="/profile"
                className={cn(
                  "p-2 rounded-lg transition-all",
                  pathname === '/profile'
                    ? "bg-brand-600/20 text-brand-400"
                    : "text-gray-400 hover:text-white hover:bg-white/5"
                )}
              >
                <User className="w-5 h-5" />
              </Link>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden p-2 text-gray-400 hover:text-white"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-xl border-t border-white/10 md:hidden">
        <div className="flex items-center justify-around h-16 px-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-1 px-3 py-2 rounded-lg text-xs font-medium transition-all min-w-[60px]",
                pathname === item.href
                  ? "text-brand-400"
                  : "text-gray-500"
              )}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </Link>
          ))}
          <Link
            href="/profile"
            className={cn(
              "flex flex-col items-center gap-1 px-3 py-2 rounded-lg text-xs font-medium transition-all min-w-[60px]",
              pathname === '/profile'
                ? "text-brand-400"
                : "text-gray-500"
            )}
          >
            <User className="w-5 h-5" />
            Profile
          </Link>
        </div>
      </nav>

      {/* Mobile Slide Menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="absolute inset-0 bg-black/60" onClick={() => setMobileOpen(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-72 bg-gray-900 border-l border-white/10 p-6 pt-20">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">Categories</p>
              {artistCategories.map((cat) => (
                <Link
                  key={cat.href}
                  href={cat.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:text-white hover:bg-white/5 transition-all"
                >
                  <cat.icon className="w-5 h-5" />
                  {cat.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Spacer for fixed nav */}
      <div className="h-16" />
    </>
  )
}
