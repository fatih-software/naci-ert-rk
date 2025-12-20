import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import type { Metadata } from 'next'
import { SpeedInsights } from "@vercel/speed-insights/next"

export const metadata: Metadata = {
  title: {
    default: "Av. Naci Ertürk | Profesyonel Hukuki Danışmanlık | İstanbul",
    template: "%s | Av. Naci Ertürk"
  },
  description: "17 yıllık tecrübe ile ceza hukuku, aile hukuku, ticaret hukuku ve miras hukuku alanlarında profesyonel hukuki danışmanlık hizmeti. İstanbul merkezli avukatlık ofisi.",
  keywords: ["avukat", "hukuk", "ceza hukuku", "aile hukuku", "ticaret hukuku", "miras hukuku", "İstanbul avukat", "Naci Ertürk", "hukuki danışmanlık", "boşanma avukatı", "ceza avukatı"],
  authors: [{ name: "Av. Naci Ertürk" }],
  creator: "Av. Naci Ertürk",
  publisher: "Av. Naci Ertürk",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://www.example.com'), // Gerçek domain ile değiştirilmeli
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    url: 'https://www.example.com',
    siteName: 'Av. Naci Ertürk',
    title: 'Av. Naci Ertürk | Profesyonel Hukuki Danışmanlık',
    description: '17 yıllık tecrübe ile ceza hukuku, aile hukuku, ticaret hukuku ve miras hukuku alanlarında profesyonel hukuki danışmanlık hizmeti.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Av. Naci Ertürk - Profesyonel Hukuki Danışmanlık',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Av. Naci Ertürk | Profesyonel Hukuki Danışmanlık',
    description: '17 yıllık tecrübe ile profesyonel hukuki danışmanlık hizmeti.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    // Google Search Console verification kodu buraya eklenebilir
    // google: 'your-verification-code',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body className="min-h-screen flex flex-col">
        <SpeedInsights/>
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  )
}

