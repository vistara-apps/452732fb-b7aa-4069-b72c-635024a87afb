import type { Metadata } from 'next'
import { Providers } from './providers'
import './globals.css'

export const metadata: Metadata = {
  title: 'Exclusive Content Hub',
  description: 'Unlock and monetize premium content directly within Farcaster',
  openGraph: {
    title: 'Exclusive Content Hub',
    description: 'Unlock and monetize premium content directly within Farcaster',
    images: ['/og-image.png'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
