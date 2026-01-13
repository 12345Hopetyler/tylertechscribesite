import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'TYLERTECH SCRIBE - Digital Solutions & IT Training',
  description: 'Modern digital solutions, creative designs, and practical IT training that help organizations and individuals in Malawi thrive in the digital era.',
  keywords: 'web development, IT training, graphic design, Malawi, Blantyre, office training, computer fundamentals',
  authors: [{ name: 'TYLERTECH SCRIBE' }],
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-white text-neutral-900 antialiased`}>
        <div className="min-h-screen">
          <a href="#maincontent" className="skip-to-main-content">Skip to content</a>
          {children}
        </div>
      </body>
    </html>
  )
}