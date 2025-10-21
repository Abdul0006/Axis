import { Metadata } from 'next'
import AnimatePageWrapper from '@/components/animate-page-wrapper'
import ProjectCard from '@/components/project-card'
import JSONLd from '@/components/json-ld'

export const metadata: Metadata = {
  title: 'Projects - Governance Axis',
  description:
    'Explore Governance Axis projects: successful initiatives in governance, development, and institutional strengthening.',
}

// ✅ Only pass plain data (no React components)
const projects = [
  {
    id: 1,
    title: 'USAID’s $143M Pakistan Reading Project',
    description:
      'Strengthening early grade reading outcomes through teacher training, curriculum development, and community engagement.',
    technologies: ['Education', 'Capacity Building', 'Monitoring & Evaluation'],
    icon: 'BookOpen',
  },
  {
    id: 2,
    title: 'Khyber Pakhtunkhwa Reconstruction Program',
    description:
      'Post-conflict infrastructure development and governance strengthening in KPK province.',
    technologies: ['Infrastructure', 'Governance', 'Conflict Recovery'],
    icon: 'Target',
  },
  {
    id: 3,
    title: 'Digital Governance Platform for Punjab',
    description:
      'Development of an e-governance system to improve citizen-government interactions.',
    technologies: ['Technology', 'Digital Transformation', 'Public Administration'],
    icon: 'Globe',
  },
  {
    id: 4,
    title: 'Democratic Accountability Initiative',
    description:
      'Enhancing transparency and citizen engagement in local government processes.',
    technologies: ['Democracy', 'Accountability', 'Community Engagement'],
    icon: 'Users',
  },
  {
    id: 5,
    title: 'Climate-Resilient Agriculture Program',
    description:
      'Building adaptive capacity of farming communities to climate change impacts.',
    technologies: ['Climate Change', 'Agriculture', 'Resilience'],
    icon: 'BarChart3',
  },
  {
    id: 6,
    title: 'Women’s Political Participation Project',
    description:
      'Increasing women’s representation and leadership in local governance structures.',
    technologies: ['Gender', 'Political Participation', 'Inclusion'],
    icon: 'Briefcase',
  },
]

const projectPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Projects - Governance Axis',
  description:
    'Explore Governance Axis projects: successful initiatives in governance, development, and institutional strengthening.',
  url: 'https://www.governanceaxis.com/projects',
  mainEntity: {
    '@type': 'Organization',
    name: 'Governance Axis',
  },
  hasPart: projects.map((project) => ({
    '@type': 'Project',
    name: project.title,
    description: project.description,
    about: project.technologies,
  })),
}

export default function ProjectsPage() {
  return (
    <>
      <JSONLd json={projectPageSchema} />
      <AnimatePageWrapper>
        <div className="min-h-screen bg-background dark:bg-background py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold text-text-primary mb-4">
                Our Impactful Projects
              </h1>
              <p className="text-xl text-text-secondary">
                Successful initiatives demonstrating our approach and expertise
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  id={project.id}
                  title={project.title}
                  description={project.description}
                  technologies={project.technologies}
                  icon={project.icon}
                  index={index}
                />
              ))}
            </div>
          </div>
        </div>
      </AnimatePageWrapper>
    </>
  )
}
