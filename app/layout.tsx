import type { Metadata, Viewport } from 'next'
import '@fontsource-variable/anek-latin/wdth.css'
import '@fontsource-variable/red-hat-mono'
import './globals.css'
import { me } from '@/lib/content'

export const metadata: Metadata = {
  metadataBase: new URL(me.site),
  title: `${me.name}, software engineer`,
  description: me.intro,
  authors: [{ name: me.name, url: me.site }],
  alternates: { canonical: '/' },
  openGraph: { type: 'website', url: '/', siteName: me.name, title: me.name, description: me.intro },
  twitter: { card: 'summary_large_image', creator: '@santoshmanguli' },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f7b90f' },
    { media: '(prefers-color-scheme: dark)', color: '#24060f' },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
