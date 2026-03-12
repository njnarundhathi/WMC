import type { Metadata } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  weight: ['400', '700', '900'],
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Women Makers Celebration 2026 — TinkerHub',
  description:
    'The closing celebration of Tink Her Hack 4.0 — bringing together 300+ makers, mentors, and educators. April 14, 2026 · KSUM, Kochi.',
  openGraph: {
    title: 'Women Makers Celebration 2026',
    description: 'Celebrating the builders, mentors, and educators behind Tink Her Hack 4.0. April 14 · KSUM, Kochi.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
