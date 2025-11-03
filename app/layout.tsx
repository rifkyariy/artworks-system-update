import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'ASCII Art Display',
  description: 'Display ASCII art with blue background',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
