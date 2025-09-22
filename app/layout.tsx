import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Pradyumna Nunna - Software Engineer & Graduate Student',
  description: 'Portfolio of Pradyumna Nunna, Computer Systems Engineering graduate student at Northeastern University seeking full-time software engineering opportunities.',
  keywords: 'Pradyumna Nunna, Software Engineer, React, Node.js, Full Stack Developer, Northeastern University',
  authors: [{ name: 'Pradyumna Nunna' }],
  openGraph: {
    title: 'Pradyumna Nunna - Software Engineer',
    description: 'Computer Systems Engineering graduate student specializing in full-stack development',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
