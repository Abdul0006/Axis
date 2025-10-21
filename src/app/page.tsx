import Hero from '@/components/hero'
import Services from '@/components/services'
import Approach from '@/components/approach'
import WhyUs from '@/components/why-us'
import LatestBlogs from '@/components/latest-blogs'
import SatisfiedClients from '@/components/satisfied-clients'
import OurPartners from '@/components/our-partners'
import AnimatePageWrapper from '@/components/animate-page-wrapper'
import JSONLd from '@/components/json-ld'

export default function Home() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Governance Axis",
    "description": "A development consulting firm specializing in designing locally-led solutions with global standards for lasting impact.",
    "url": "https://www.governanceaxis.com",
    "logo": "https://www.governanceaxis.com/logo.png",
    "foundingDate": "2010",
    "founders": [
      {
        "@type": "Person",
        "name": "Governance Axis Leadership"
      }
    ],
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "123 Governance Avenue",
      "addressLocality": "Karachi",
      "addressRegion": "Sindh",
      "postalCode": "75500",
      "addressCountry": "PK"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+1-555-123-4567",
      "contactType": "customer service",
      "email": "info@governanceaxis.com"
    },
    "sameAs": [
      "https://www.linkedin.com/company/governance-axis",
      "https://twitter.com/governanceaxis"
    ],
    "areaServed": [
      {
        "@type": "Country",
        "name": "Pakistan"
      },
      {
        "@type": "Country",
        "name": "Afghanistan"
      },
      {
        "@type": "Country",
        "name": "Bangladesh"
      }
    ],
    "serviceType": [
      "Strategic Planning",
      "Policy Analysis",
      "Program Design",
      "Capacity Building",
      "Monitoring & Evaluation",
      "Research & Analysis"
    ]
  };

  return (
    <>
      <JSONLd json={organizationSchema} />
      <AnimatePageWrapper>
        <div className="min-h-screen">
          <Hero />
          <Services />
          <Approach />
          <WhyUs />
          <LatestBlogs />
          <SatisfiedClients />
          <OurPartners />
        </div>
      </AnimatePageWrapper>
    </>
  )
}