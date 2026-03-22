import localFont from 'next/font/local'
import { ThemeProvider } from 'next-themes'
import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import './globals.css'

const satoshi = localFont({
  src: [
    { path: '../public/fonts/Satoshi-Regular.woff', weight: '400', style: 'normal' },
    { path: '../public/fonts/Satoshi-Medium.woff', weight: '500', style: 'normal' },
  ],
  variable: '--font-satoshi',
})

export const metadata: Metadata = {
  title: 'SquareDev — Presentation',
  description: 'Shaping the New Era of Intelligent Organizations',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${satoshi.variable} font-satoshi antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
