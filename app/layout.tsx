import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'KodNest Premium Build System',
  description: 'AI Resume Builder - Build Track',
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
