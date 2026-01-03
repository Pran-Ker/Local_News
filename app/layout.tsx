import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Local News',
  description: 'Your source for local news and updates',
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
