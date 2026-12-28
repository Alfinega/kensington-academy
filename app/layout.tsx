import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import { site } from '@/lib/content'
import { Header, Footer } from '@/components/ui'
import './globals.css'

const body = localFont({ src: '../fonts/sofia-sans.woff2', weight: '1 1000', variable: '--f-body', display: 'swap' })
const head = localFont({ src: '../fonts/sofia-sans-xc.woff2', weight: '1 1000', variable: '--f-head', display: 'swap' })

export const metadata: Metadata = {
  title: { default: `${site.name}, football academy in Kampala`, template: `%s | ${site.name}` },
  description: 'Football training for boys and girls aged 3 to 17 on Kisaasi Kyanja Road, Kampala, Uganda.',
  robots: site.preview ? { index: false, follow: false } : undefined,
}
export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#141d44' }

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-UG" className={`${body.variable} ${head.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to the page</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
