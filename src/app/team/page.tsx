import { Metadata } from 'next'
import AnimatePageWrapper from '@/components/animate-page-wrapper'
import JSONLd from '@/components/json-ld'
import { User, Mail, Phone, Linkedin, Twitter } from 'lucide-react'
import TeamMemberCard from '@/components/team-member-card'

export const metadata: Metadata = {
  title: 'Our Team - Governance Axis',
  description: 'Meet the expert team at Governance Axis, specializing in governance, development, and policy consulting.',
}

// Dummy team data
const teamMembers = [
  {
    id: 1,
    name: 'Dr. Sarah Johnson',
    position: 'CEO & Founder',
    bio: '20+ years of experience in governance and development with $2B+ in managed portfolios.',
    email: 's.johnson@governanceaxis.com',
    phone: '+1 (555) 123-4567',
    linkedin: 'https://linkedin.com/in/sarahjohnson',
    twitter: 'https://twitter.com/sarahjohnson',
    expertise: ['Strategic Planning', 'Policy Analysis', 'Institutional Development']
  },
  {
    id: 2,
    name: 'Dr. Ahmed Khan',
    position: 'Chief Strategy Officer',
    bio: '15+ years of experience in policy analysis and program design with $1.5B+ in managed portfolios.',
    email: 'a.khan@governanceaxis.com',
    phone: '+1 (555) 234-5678',
    linkedin: 'https://linkedin.com/in/ahmedkhan',
    twitter: 'https://twitter.com/ahmedkhan',
    expertise: ['Policy Analysis', 'Program Design', 'Capacity Building']
  },
  {
    id: 3,
    name: 'Prof. Maria Rodriguez',
    position: 'Director of Research',
    bio: '18+ years of experience in research and evaluation with $1.2B+ in managed portfolios.',
    email: 'm.rodriguez@governanceaxis.com',
    phone: '+1 (555) 345-6789',
    linkedin: 'https://linkedin.com/in/mariarodriguez',
    twitter: 'https://twitter.com/mariarodriguez',
    expertise: ['Research & Analysis', 'Monitoring & Evaluation', 'Data Analytics']
  },
  {
    id: 4,
    name: 'Dr. James Wilson',
    position: 'Senior Advisor',
    bio: '25+ years of experience in governance and institutional development with $3B+ in managed portfolios.',
    email: 'j.wilson@governanceaxis.com',
    phone: '+1 (555) 456-7890',
    linkedin: 'https://linkedin.com/in/jameswilson',
    twitter: 'https://twitter.com/jameswilson',
    expertise: ['Institutional Development', 'Governance', 'Capacity Building']
  },
  {
    id: 5,
    name: 'Dr. Fatima Ahmed',
    position: 'Program Director',
    bio: '12+ years of experience in program design and implementation with $800M+ in managed portfolios.',
    email: 'f.ahmed@governanceaxis.com',
    phone: '+1 (555) 567-8901',
    linkedin: 'https://linkedin.com/in/fatimaahmed',
    twitter: 'https://twitter.com/fatimaahmed',
    expertise: ['Program Design', 'Implementation', 'M&E Systems']
  },
  {
    id: 6,
    name: 'Dr. Robert Chen',
    position: 'Technical Director',
    bio: '16+ years of experience in technical assistance and capacity development with $1B+ in managed portfolios.',
    email: 'r.chen@governanceaxis.com',
    phone: '+1 (555) 678-9012',
    linkedin: 'https://linkedin.com/in/robertchen',
    twitter: 'https://twitter.com/robertchen',
    expertise: ['Technical Assistance', 'Capacity Development', 'Training']
  }
]

const teamPageSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "name": "Our Team - Governance Axis",
  "description": "Meet the expert team at Governance Axis, specializing in governance, development, and policy consulting.",
  "url": "https://www.governanceaxis.com/team",
  "mainEntity": {
    "@type": "Organization",
    "name": "Governance Axis"
  },
  "hasPart": teamMembers.map(member => ({
    "@type": "Person",
    "name": member.name,
    "jobTitle": member.position,
    "description": member.bio,
    "email": member.email,
    "telephone": member.phone,
    "sameAs": [
      member.linkedin,
      member.twitter
    ],
    "knowsAbout": member.expertise
  }))
};

export default function TeamPage() {
  return (
    <>
      <JSONLd json={teamPageSchema} />
      <AnimatePageWrapper>
        <div className="min-h-screen bg-background dark:bg-background py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold text-text-primary mb-4">Our Expert Team</h1>
              <p className="text-xl text-text-secondary">Meet the professionals behind Governance Axis</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {teamMembers.map((member, index) => (
                <TeamMemberCard 
                  key={member.id} 
                  id={member.id} 
                  name={member.name} 
                  position={member.position} 
                  bio={member.bio} 
                  email={member.email}
                  phone={member.phone}
                  linkedin={member.linkedin}
                  twitter={member.twitter}
                  expertise={member.expertise}
                  index={index}
                />
              ))}
            </div>
            
            <div className="mt-16 text-center">
              <div className="inline-flex items-center bg-primary/20 text-primary px-6 py-3 rounded-full">
                <User className="h-5 w-5 mr-2" />
                <span className="font-bold">50+ Expert Professionals Worldwide</span>
              </div>
            </div>
          </div>
        </div>
      </AnimatePageWrapper>
    </>
  )
}