import { Analytics } from '@vercel/analytics/next'
import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Vivek Startup | Hire Skilled Remote Professionals – Bookkeepers, Tax Assistants & More',
  description:
    'Scale your business with pre-vetted remote professionals at up to 70% less than local hiring costs. Expert Bookkeepers, Tax Assistants, AutoCAD Designers, Marketing & Cold Calling teams available now.',
  keywords: [
    'remote professionals',
    'hire bookkeeper',
    'tax assistant',
    'AutoCAD designer',
    'cold caller',
    'outsourcing company',
    'remote workforce',
    'virtual assistant',
    'vivek startup',
  ],
  openGraph: {
    title: 'Vivek Startup | Remote Workforce Solutions',
    description:
      'Hire skilled remote professionals at a fraction of local costs. Bookkeepers, Tax Assistants, AutoCAD Designers, and more.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Vivek Startup',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vivek Startup | Remote Workforce Solutions',
    description:
      'Hire skilled remote professionals at a fraction of local costs.',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} bg-background`}>
      <body className="font-sans antialiased bg-background">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
