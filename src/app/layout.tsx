import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Islip + Company, CPAs | Sacramento\'s Premier Accounting Firm',
  description: 'Islip + Company, CPAs - Sacramento\'s premier accounting firm with 30+ years of experience. Fearless. Passionate. Experienced. Call (916) 488-1900',
  keywords: 'CPA Sacramento, tax preparation, bookkeeping services, financial auditing, business tax planning, certified public accountant',
  authors: [{ name: 'Islip + Company, CPAs' }],
  icons: {
    icon: [
      { url: '/logo.png', type: 'image/png' },
    ],
    apple: [
      { url: '/logo.png' },
    ],
  },
  openGraph: {
    title: 'Islip + Company, CPAs | Sacramento\'s Premier Accounting Firm',
    description: 'Professional accounting services with 30+ years of experience serving businesses, individuals, and non-profits in Sacramento.',
    url: 'https://islipcompany.com',
    siteName: 'Islip + Company, CPAs',
    locale: 'en_US',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="canonical" href="https://islipcompany.com" />
      </head>
      <body className={`${inter.className} antialiased bg-white text-gray-900`}>
        {children}
      </body>
    </html>
  )
}