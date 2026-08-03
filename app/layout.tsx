import type { Metadata, Viewport } from 'next'
import { Bricolage_Grotesque, Space_Grotesk } from 'next/font/google'
import './globals.css'

const display = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['400', '500', '600', '700', '800'],
})

const body = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['400', '500', '600', '700'],
})

export const metadata: Metadata = {
  title: 'Aetherbound: Ashes of the Vanguard — PC (Steam) Key | Playwid',
  description:
    'Buy Aetherbound: Ashes of the Vanguard from verified Playwid sellers. Compare 9 offers, instant delivery, 24/7 support. Global & regional keys.',
  generator: 'v0.app',
}

export const viewport: Viewport = {
  themeColor: '#0e0e10',
  colorScheme: 'dark',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" dir="ltr" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  )
}
