import type { Metadata } from 'next'
import { SessionProvider } from 'next-auth/react'
import './globals.css'

import { Plausible } from './plausible'

export const metadata: Metadata = {
  title: 'Next.js Application Example using OpenID Connect',
  description: 'This example demonstrates how to authenticate users in a Next.js Application using OpenID Connect Protocol.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" />
      </head>
      <body className="bg-surface min-h-screen font-sans antialiased">
        <Plausible />
        <SessionProvider>
          {children}
        </SessionProvider>
      </body>
    </html>
  )
}
