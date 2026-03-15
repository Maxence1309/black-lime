import type { Metadata } from 'next'
import { Bebas_Neue, Chakra_Petch, Space_Mono } from 'next/font/google'
import './globals.css'

const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-bebas',
  display: 'swap',
})

const chakraPetch = Chakra_Petch({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-chakra',
  display: 'swap',
})

const spaceMono = Space_Mono({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-space',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'BLACK//LIME — Porter le Signal',
  description: 'Streetwear futuriste. Identité urbaine. Signal digital. Édition limitée.',
  keywords: ['streetwear', 'techwear', 'futuriste', 'mode', 'urbain'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${bebasNeue.variable} ${chakraPetch.variable} ${spaceMono.variable}`}
    >
      <body className="bg-black text-white overflow-x-hidden noise-overlay">
        {children}
      </body>
    </html>
  )
}
