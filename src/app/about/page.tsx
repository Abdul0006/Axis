import { Metadata } from 'next'
import AnimatePageWrapper from '@/components/animate-page-wrapper'
import JSONLd from '@/components/json-ld'
import { Target, Award, BookOpen } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About Us - Governance Axis',
  description: 'Learn about Governance Axis, a development consulting firm specializing in locally-led solutions with global standards.',
}

export default function AboutPage() {
  const aboutPageSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "About Governance Axis",
    "description": "Learn about Governance Axis, a development consulting firm specializing in locally-led solutions with global standards.",
    "url": "https://www.governanceaxis.com/about",
    "mainEntity": {
      "@type": "Organization",
      "name": "Governance Axis",
      "description": "A development consulting firm specializing in designing locally-led solutions with global standards for lasting impact.",
      "foundingDate": "2010",
      "memberOf": "Governance Professional Associations"
    },
    "hasPart": [
      {
        "@type": "WebSection",
        "name": "Our Mission",
        "description": "Our mission is to strengthen governance systems and processes through evidence-based, participatory, and results-driven approaches."
      },
      {
        "@type": "WebSection",
        "name": "Leadership Credentials",
        "description": "Leadership with decades of combined experience managing $4B+ in donor portfolios."
      },
      {
        "@type": "WebSection",
        "name": "Our Approach",
        "description": "Evidence-Based, Participatory, and Results-Driven approaches to governance challenges."
      }
    ]
  };

  return (
    <>
      <JSONLd json={aboutPageSchema} />
      <AnimatePageWrapper>
        <div className="min-h-screen bg-background dark:bg-background py-16">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold text-text-primary mb-4">About Governance Axis</h1>
            </div>
            
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p className="text-xl text-text-secondary mb-8 text-center">
                Governance Axis is a development consulting firm that specializes in designing and implementing locally-led solutions with global standards for lasting impact.
              </p>
              
              <div className="bg-background-card rounded-xl p-8 mb-12 border border-border dark:border-border">
                <h2 className="text-2xl font-bold text-text-primary mb-6 flex items-center">
                  <Target className="h-6 w-6 mr-2 text-primary" /> Our Mission
                </h2>
                <p className="text-text-secondary mb-6">
                  Our mission is to strengthen governance systems and processes through evidence-based, participatory, and results-driven approaches. We work with governments, donors, and civil society organizations to create sustainable institutional change.
                </p>
                
                <p className="text-text-secondary">
                  After two decades of experience across diverse contexts, we have developed a deep understanding of the complexities of governance challenges and the solutions required to address them effectively.
                </p>
              </div>
              
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-text-primary mb-6 flex items-center">
                  <Award className="h-6 w-6 mr-2 text-primary" /> Leadership Credentials & Experience
                </h2>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <div className="bg-primary/20 text-primary rounded-full p-2 mr-4 mt-1">
                      <Target className="h-5 w-5" />
                    </div>
                    <span className="text-text-secondary">Leadership with combined experience managing $4B+ in donor portfolios</span>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-primary/20 text-primary rounded-full p-2 mr-4 mt-1">
                      <Award className="h-5 w-5" />
                    </div>
                    <span className="text-text-secondary">Seasoned leadership team with decades of combined experience in governance and development</span>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-primary/20 text-primary rounded-full p-2 mr-4 mt-1">
                      <BookOpen className="h-5 w-5" />
                    </div>
                    <span className="text-text-secondary">Proven track record of implementing programs in complex political and social environments</span>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-primary/20 text-primary rounded-full p-2 mr-4 mt-1">
                      <Target className="h-5 w-5" />
                    </div>
                    <span className="text-text-secondary">Deep expertise in policy analysis, institutional development, and capacity building</span>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-primary/20 text-primary rounded-full p-2 mr-4 mt-1">
                      <Award className="h-5 w-5" />
                    </div>
                    <span className="text-text-secondary">Strong networks and partnerships with local institutions, governments, and international organizations</span>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-primary/20 text-primary rounded-full p-2 mr-4 mt-1">
                      <BookOpen className="h-5 w-5" />
                    </div>
                    <span className="text-text-secondary">Innovation in monitoring, evaluation, and learning systems to ensure accountability and impact</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-background-card border border-border dark:border-border rounded-xl p-8">
                <h2 className="text-2xl font-bold text-text-primary mb-4 flex items-center">
                  <BookOpen className="h-6 w-6 mr-2 text-primary" /> Our Approach
                </h2>
                <p className="text-text-secondary mb-4">
                  We believe in the power of contextually appropriate solutions. Our approach is:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-text-secondary">
                  <li><span className="font-semibold">Evidence-Based:</span> Grounded in rigorous research and data-driven insights</li>
                  <li><span className="font-semibold">Participatory:</span> Engaging all stakeholders to ensure solutions are contextually appropriate</li>
                  <li><span className="font-semibold">Results-Driven:</span> Focusing on measurable outcomes and sustainable impact</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </AnimatePageWrapper>
    </>
  )
}