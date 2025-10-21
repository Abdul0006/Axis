import { Metadata } from 'next'
import AnimatePageWrapper from '@/components/animate-page-wrapper'
import JSONLd from '@/components/json-ld'
import { Phone, Mail, Globe, MapPin, Clock } from 'lucide-react'
import ContactForm from '@/components/contact-form'

export const metadata: Metadata = {
  title: 'Contact Us - Governance Axis',
  description: 'Get in touch with Governance Axis for inquiries about our governance and development consulting services.',
}

export default function ContactPage() {
  const contactPageSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "name": "Contact Us - Governance Axis",
    "description": "Get in touch with Governance Axis for inquiries about our governance and development consulting services.",
    "url": "https://www.governanceaxis.com/contact",
    "mainEntity": {
      "@type": "Organization",
      "name": "Governance Axis",
      "contactPoint": [
        {
          "@type": "ContactPoint",
          "telephone": "+1-555-123-4567",
          "contactType": "customer service",
          "email": "info@governanceaxis.com",
          "areaServed": "Worldwide",
          "availableLanguage": ["English", "Urdu"]
        }
      ],
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "123 Governance Avenue",
        "addressLocality": "Karachi",
        "addressRegion": "Sindh",
        "postalCode": "75500",
        "addressCountry": "PK"
      }
    }
  };

  return (
    <>
      <JSONLd json={contactPageSchema} />
      <AnimatePageWrapper>
        <div className="min-h-screen bg-background dark:bg-background py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h1 className="text-4xl font-bold text-text-primary mb-4">Get In Touch</h1>
                <p className="text-xl text-text-secondary">We'd love to hear from you. Fill out the form below to contact our team.</p>
              </div>
              
              <div className="flex flex-col lg:flex-row gap-12">
                <div className="lg:w-1/2">
                  <ContactForm />
                </div>
                
                <div className="lg:w-1/2">
                  <div className="bg-background-card rounded-xl p-8 h-full border border-border">
                    <h2 className="text-2xl font-bold text-text-primary mb-6">
                      Contact Information
                    </h2>
                    
                    <div className="space-y-6">
                      <div className="flex items-start">
                        <div className="flex-shrink-0 bg-primary/20 text-primary rounded-lg p-3">
                          <Phone className="h-6 w-6" />
                        </div>
                        <div className="ml-4">
                          <h3 className="text-lg font-medium text-text-primary">Phone</h3>
                          <p className="text-text-secondary mt-1">+1 (555) 123-4567</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start">
                        <div className="flex-shrink-0 bg-primary/20 text-primary rounded-lg p-3">
                          <Mail className="h-6 w-6" />
                        </div>
                        <div className="ml-4">
                          <h3 className="text-lg font-medium text-text-primary">Email</h3>
                          <p className="text-text-secondary mt-1">info@governanceaxis.com</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start">
                        <div className="flex-shrink-0 bg-primary/20 text-primary rounded-lg p-3">
                          <Globe className="h-6 w-6" />
                        </div>
                        <div className="ml-4">
                          <h3 className="text-lg font-medium text-text-primary">Website</h3>
                          <p className="text-text-secondary mt-1">www.governanceaxis.com</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start">
                        <div className="flex-shrink-0 bg-primary/20 text-primary rounded-lg p-3">
                          <MapPin className="h-6 w-6" />
                        </div>
                        <div className="ml-4">
                          <h3 className="text-lg font-medium text-text-primary">Address</h3>
                          <p className="text-text-secondary mt-1">123 Governance Avenue<br />Policy District, Karachi 75500<br />Pakistan</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-10">
                      <h2 className="text-2xl font-bold text-text-primary mb-4">Office Hours</h2>
                      <ul className="space-y-2 text-text-secondary">
                        <li className="flex justify-between border-b border-border pb-2">
                          <span>Monday - Friday</span>
                          <span className="flex items-center"><Clock className="mr-1 h-4 w-4" /> 9:00 AM - 5:00 PM</span>
                        </li>
                        <li className="flex justify-between border-b border-border pb-2">
                          <span>Saturday</span>
                          <span className="flex items-center"><Clock className="mr-1 h-4 w-4" /> 10:00 AM - 2:00 PM</span>
                        </li>
                        <li className="flex justify-between pb-2">
                          <span>Sunday</span>
                          <span>Closed</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </AnimatePageWrapper>
    </>
  )
}