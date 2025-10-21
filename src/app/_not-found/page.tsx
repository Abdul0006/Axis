import { Metadata } from 'next'
import Link from 'next/link'
import { Home, Search } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Page Not Found - Governance Axis',
  description: 'The page you are looking for could not be found.',
}

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background dark:bg-background flex items-center justify-center py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="bg-background-card rounded-xl p-8 border border-border dark:border-border shadow-lg">
            <div className="flex justify-center mb-6">
              <div className="bg-primary/20 text-primary rounded-full p-4">
                <Search className="h-12 w-12" />
              </div>
            </div>
            
            <h1 className="text-4xl font-bold text-text-primary mb-4">Page Not Found</h1>
            <p className="text-xl text-text-secondary mb-8">
              The page you are looking for could not be found.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/">
                <button className="w-full sm:w-auto px-6 py-3 bg-primary hover:bg-primary-dark text-white rounded-md transition-colors font-medium flex items-center justify-center">
                  <Home className="mr-2 h-4 w-4" /> Go Home
                </button>
              </Link>
              
              <Link href="/contact">
                <button className="w-full sm:w-auto px-6 py-3 border border-primary text-primary hover:bg-primary/10 rounded-md transition-colors font-medium flex items-center justify-center">
                  <Search className="mr-2 h-4 w-4" /> Contact Us
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}