import { Analytics } from '@vercel/analytics/next'
import type { Metadata } from 'next'
import { Manrope, Inter, Geist_Mono } from 'next/font/google'
import './globals.css'

const manrope = Manrope({
  variable: '--font-manrope',
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
})

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'CloudRack Systems Inc. | Enterprise IT Solutions & Technology Staffing',
  description:
    'CloudRack Systems Inc. provides enterprise IT solutions, cloud and platform modernization, AI-enabled systems, infrastructure reliability, systems integration, and specialized technology staffing.',
  keywords: [
    'Enterprise IT solutions',
    'Technology staffing',
    'Cloud modernization',
    'AI-enabled systems',
    'Infrastructure reliability',
    'Application engineering',
    'Systems integration',
    'IT consulting',
  ],
  generator: 'v0.app',
  openGraph: {
    title: 'CloudRack Systems Inc. | Enterprise IT Solutions & Technology Staffing',
    description:
      'Premium IT solutions and technology staffing partner helping organizations modernize platforms, strengthen infrastructure, and deploy AI-enabled systems.',
    type: 'website',
  },
  icons: {
    icon: [
      {
        url: '/cloudrack-favicon-32.png',
        type: 'image/png',
        sizes: '32x32',
      },
      {
        url: '/cloudrack-favicon-48.png',
        type: 'image/png',
        sizes: '48x48',
      },
    ],
    shortcut: '/favicon.ico',
    apple: [{ url: '/cloudrack-apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
}

export const viewport = {
  themeColor: '#06101d',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${inter.variable} ${geistMono.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
