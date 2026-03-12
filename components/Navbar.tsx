'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Program', href: '#schedule' },
  { label: 'Speakers', href: '#speakers' },
  { label: 'Impact', href: '#impact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-cream/95 backdrop-blur-md border-b border-brown/10 py-3' : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-baseline gap-1.5 group">
          <span className="font-serif text-2xl font-black text-orange leading-none">WMC</span>
          <span className="font-sans text-xs font-bold text-brown/50 tracking-widest">'26</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <li key={l.href}>
              <a href={l.href} className="font-sans text-sm font-medium text-brown/60 hover:text-orange transition-colors tracking-wide">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right: Rotating badge + CTA */}
        <div className="hidden md:flex items-center gap-4">
          <div className="relative w-12 h-12">
            <svg viewBox="0 0 100 100" className="w-full h-full badge-spin">
              <path id="circle" d="M50,10 a40,40 0 1,1 -0.1,0 Z" fill="none"/>
              <text fontSize="13" fontFamily="sans-serif" fontWeight="700" fill="#FF5B00">
                <textPath href="#circle" startOffset="0%">APR 14 · KSUM · 2026 · WMC ·</textPath>
              </text>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-orange font-bold text-xs">✦</span>
            </div>
          </div>
          <a href="#about"
            className="bg-brown text-cream font-sans font-bold text-sm px-5 py-2.5 rounded-full hover:bg-orange transition-colors duration-200">
            Explore →
          </a>
        </div>

        {/* Mobile hamburger */}
        <button className="md:hidden text-brown" onClick={() => setOpen(!open)}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            }
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-cream border-t border-brown/10 px-6 py-4 space-y-4">
          {links.map(l => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}
              className="block font-sans text-base font-medium text-brown hover:text-orange">
              {l.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  )
}
