import type { Metadata } from 'next'
import { Cormorant_Garamond, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
export const metadata: Metadata = {
  title: 'Three Arch Inn | Oceanside, Oregon Coast',

  description: 'A cozy boutique inn on the Oregon Coast in Oceanside, OR. Wake up to stunning views of Three Arch Rocks and the Pacific Ocean. Book your coastal retreat today.',

  verification: {
    google: "Eo6jJdw8pzsCo0uh369ZZV8b0tnSbj7nrLDFqepA5EQ",
  },

  generator: 'v0.app',

  icons: {
    icon: '/icon.png',
    apple: '/icon.png',
  },
}
const cormorant = Cormorant_Garamond({ 
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-serif"
});

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-sans"
});

export const metadata: Metadata = {
  title: 'Three Arch Inn | Oceanside, Oregon Coast',
  description: 'A cozy boutique inn on the Oregon Coast in Oceanside, OR. Wake up to stunning views of Three Arch Rocks and the Pacific Ocean. Book your coastal retreat today.',
  generator: 'v0.app',
  icons: {
    icon: '/icon.png',
    apple: '/icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${cormorant.variable} ${inter.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
