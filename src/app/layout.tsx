import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import { Analytics } from '@vercel/analytics/react';
import { ThemeProviderWrapper } from '@/components/theme-provider-wrapper';

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Governance Axis - Designing Solutions That Deliver',
  description: 'Locally-Led Solutions. Global Standards. Lasting Impact.',
  keywords: 'governance, consulting, development, pakistan, policy, capacity building',
  authors: [{ name: 'Governance Axis' }],
  creator: 'Governance Axis',
  publisher: 'Governance Axis',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://governanceaxis.com',
    title: 'Governance Axis - Designing Solutions That Deliver',
    description: 'Locally-Led Solutions. Global Standards. Lasting Impact.',
    siteName: 'Governance Axis',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Governance Axis - Designing Solutions That Deliver',
    description: 'Locally-Led Solutions. Global Standards. Lasting Impact.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProviderWrapper>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow">
              {children}
            </main>
            <Footer />
            <Analytics />
          </div>
        </ThemeProviderWrapper>
      </body>
    </html>
  )
}

