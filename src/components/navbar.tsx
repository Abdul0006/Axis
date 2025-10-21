'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { Menu, X, Home, User, Users, FileText, Briefcase, Mail } from 'lucide-react'
import ThemeToggle from './theme-toggle'

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'About', href: '/about', icon: User },
    { name: 'Team', href: '/team', icon: Users },
    { name: 'Blogs', href: '/blogs', icon: FileText },
    { name: 'Projects', href: '/projects', icon: Briefcase },
    { name: 'Contact Us', href: '/contact', icon: Mail },
  ]

  return (
    <header 
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-background/90 dark:bg-background-card/90 backdrop-blur-sm shadow-md py-2' 
          : 'bg-transparent py-4'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-xl font-bold text-primary transition-transform hover:scale-105 active:scale-95">
              Governance Axis
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <div
                key={link.name}
                className="transition-transform hover:-translate-y-1 active:scale-95"
              >
                <Link
                  href={link.href}
                  className="flex items-center text-text-secondary hover:text-primary transition-colors font-medium"
                >
                  <link.icon className="h-4 w-4 mr-1" />
                  {link.name}
                </Link>
              </div>
            ))}
            <ThemeToggle />
            <div className="transition-transform hover:scale-105 active:scale-95">
              <Link 
                href="/contact" 
                className="bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-md transition-colors font-medium flex items-center"
              >
                <Mail className="h-4 w-4 mr-1" />
                Get Quote
              </Link>
            </div>
          </nav>

          {/* Mobile Navigation */}
          <div className="flex items-center space-x-4 md:hidden">
            <ThemeToggle />
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-text-secondary focus:outline-none transition-transform active:scale-90"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="overflow-hidden animate-slide-down">
            <div className="py-4 border-t border-border dark:border-border mt-2">
              <div className="flex flex-col space-y-4">
                {navLinks.map((link) => (
                  <div
                    key={link.name}
                    className="transition-transform active:scale-95 hover:translate-x-1"
                  >
                    <Link
                      href={link.href}
                      className="flex items-center text-text-secondary hover:text-primary transition-colors font-medium"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <link.icon className="h-4 w-4 mr-2" />
                      {link.name}
                    </Link>
                  </div>
                ))}
                <div className="transition-transform active:scale-95 hover:scale-105">
                  <Link 
                    href="/contact" 
                    className="bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-md transition-colors font-medium w-fit flex items-center"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Mail className="h-4 w-4 mr-2" />
                    Get Quote
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}