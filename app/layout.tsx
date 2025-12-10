import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Real-time Dashboard',
  description: 'Analytics dashboard by Hakinz_Tech',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
