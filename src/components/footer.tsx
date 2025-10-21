// components/footer.tsx
'use client'

import Link from 'next/link'
import ThemeToggle from './theme-toggle' // ✅ Default import
import { Twitter, Linkedin, Mail, Phone, MapPin, Globe } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-background dark:bg-background border-t border-border dark:border-border py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="transition-transform hover:-translate-y-1">
            <h3 className="text-lg font-bold text-text-primary mb-4">Governance Axis</h3>
            <p className="text-text-secondary mb-4">
              Designing solutions that deliver. Locally-led. Global standards. Lasting impact.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://twitter.com" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-secondary hover:text-primary transition-transform hover:-translate-y-1"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-secondary hover:text-primary transition-transform hover:-translate-y-1"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="mt-8 sm:mt-0 transition-transform hover:-translate-y-1">
            <h3 className="text-lg font-bold text-text-primary mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {['/', '/about', '/projects', '/blogs', '/contact'].map((href, idx) => (
                <li key={idx} className="transition-transform hover:translate-x-1">
                  <Link 
                    href={href} 
                    className="text-text-secondary hover:text-primary transition-colors"
                  >
                    {href === '/' ? 'Home' : 
                     href === '/about' ? 'About Us' :
                     href === '/projects' ? 'Projects' :
                     href === '/blogs' ? 'Insights' : 'Contact'}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services (from flyer) */}
          <div className="mt-8 sm:mt-0 transition-transform hover:-translate-y-1">
            <h3 className="text-lg font-bold text-text-primary mb-4">Our Services</h3>
            <ul className="space-y-2">
              {[
                'Climate Governance & Institutional Strengthening',
                'Economic Growth & Climate Resilience',
                'Social Sectors & Inclusive Development',
                'Research, Monitoring & Evaluation',
                'Capacity Development & Training',
                'Communications & Stakeholder Engagement'
              ].map((service, idx) => (
                <li key={idx} className="transition-transform hover:translate-x-1">
                  <Link 
                    href="/services" 
                    className="text-text-secondary hover:text-primary transition-colors text-sm"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info (from flyer) */}
          <div className="mt-8 sm:mt-0 transition-transform hover:-translate-y-1">
            <h3 className="text-lg font-bold text-text-primary mb-4">Contact Info</h3>
            <ul className="space-y-3 text-text-secondary text-sm">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                <span>Office 5, Plaza 28, Commercial Complex II, Naval Anchorage, Islamabad.</span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 text-primary mr-2 flex-shrink-0" />
                <span>+92(0) 300 856 0246</span>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 text-primary mr-2 flex-shrink-0" />
                <span>info@governanceaxis.com</span>
              </li>
              <li className="flex items-center">
                <Globe className="h-5 w-5 text-primary mr-2 flex-shrink-0" />
                <span>www.governanceaxis.com</span>
              </li>
            </ul>
            <div className="mt-6">
              <ThemeToggle />
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-border dark:border-border flex flex-col sm:flex-row justify-between items-center">
          <p className="text-text-secondary text-sm mb-4 sm:mb-0">
            &copy; {currentYear} Governance Axis. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="transition-transform hover:-translate-y-1">
              <Link href="/privacy" className="text-text-secondary hover:text-primary text-sm">
                Privacy Policy
              </Link>
            </div>
            <div className="transition-transform hover:-translate-y-1">
              <Link href="/terms" className="text-text-secondary hover:text-primary text-sm">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}