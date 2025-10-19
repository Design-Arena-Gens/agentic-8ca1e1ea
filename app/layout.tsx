import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'AI VidCV - Transform Your CV into Video',
  description: 'Create stunning video CVs with AI',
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
