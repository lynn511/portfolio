import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const fontHeading = localFont({
  src: '../assets/fonts/CalSans-SemiBold.woff2',
  variable: '--font-heading',
  display: 'swap',
})

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export const metadata: Metadata = {
  title: 'Lynn el Moussaoui | Applied AI Engineer',
  description: 'Applied AI Engineer · Software · Mathematics · Research · Workshops · Writing',
  metadataBase: new URL('https://www.lynnelmoussaoui.me'),
  openGraph: {
    title: 'Lynn el Moussaoui',
    description: 'Applied AI Engineer · Software · Mathematics · Research · Workshops · Writing',
    url: 'https://www.lynnelmoussaoui.me',
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lynn el Moussaoui',
    description: 'Applied AI Engineer · Software · Mathematics · Research · Workshops · Writing',
    images: ['/og-image.png'],
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={fontHeading.variable}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
