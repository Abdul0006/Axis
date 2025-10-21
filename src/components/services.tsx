'use client'

import ServiceCard from '@/components/service-card'
import { Briefcase, FileText, Settings, Users, BarChart3, BookOpen, Target, PieChart, Layers, Globe, Zap, Award } from 'lucide-react'
import { motion } from 'framer-motion'

const fadeInUp = {
  initial: { 
    opacity: 0, 
    y: 60 
  },
  animate: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const services = [
  {
    title: "Strategic Planning",
    description: "Comprehensive strategy development to achieve your organizational goals and maximize impact through evidence-based approaches.",
    icon: Target,
    tags: ["Long-term Vision", "Resource Allocation", "Impact Framework"],
    color: "from-blue-500 to-blue-700"
  },
  {
    title: "Policy Analysis",
    description: "In-depth analysis and recommendations for effective policy frameworks and implementation with stakeholder engagement.",
    icon: FileText,
    tags: ["Regulatory Review", "Stakeholder Mapping", "Implementation Strategy"],
    color: "from-purple-500 to-purple-700"
  },
  {
    title: "Program Design",
    description: "Custom program design tailored to your specific needs and objectives with measurable outcomes.",
    icon: Settings,
    tags: ["Needs Assessment", "Logic Models", "Risk Mitigation"],
    color: "from-green-500 to-green-700"
  },
  {
    title: "Capacity Building",
    description: "Strengthening institutional capabilities to enhance performance and sustainability through targeted interventions.",
    icon: Users,
    tags: ["Training Programs", "Skill Development", "Organizational Culture"],
    color: "from-yellow-500 to-yellow-700"
  },
  {
    title: "Monitoring & Evaluation",
    description: "Robust M&E systems to track progress, measure impact, and inform decision-making with real-time data.",
    icon: BarChart3,
    tags: ["KPI Tracking", "Data Analytics", "Performance Reporting"],
    color: "from-red-500 to-red-700"
  },
  {
    title: "Research & Analysis",
    description: "Evidence-based research and analysis to support informed decision-making with actionable insights.",
    icon: BookOpen,
    tags: ["Qualitative Studies", "Quantitative Analysis", "Policy Recommendations"],
    color: "from-indigo-500 to-indigo-700"
  },
  {
    title: "Institutional Development",
    description: "Building strong organizational foundations for sustainable growth and improved governance structures.",
    icon: Layers,
    tags: ["Governance Frameworks", "Process Optimization", "Change Management"],
    color: "from-pink-500 to-pink-700"
  },
  {
    title: "Impact Assessment",
    description: "Measuring and evaluating the long-term effects of interventions to ensure meaningful and sustainable outcomes.",
    icon: PieChart,
    tags: ["Outcome Mapping", "Beneficiary Surveys", "ROI Analysis"],
    color: "from-teal-500 to-teal-700"
  },
  {
    title: "Digital Transformation",
    description: "Leveraging technology to enhance governance processes and improve citizen engagement.",
    icon: Globe,
    tags: ["E-Governance", "Digital Platforms", "Innovation"],
    color: "from-cyan-500 to-cyan-700"
  },
  {
    title: "Rapid Response Solutions",
    description: "Quick deployment of expertise and resources for urgent governance challenges.",
    icon: Zap,
    tags: ["Emergency Response", "Crisis Management", "Agile Solutions"],
    color: "from-orange-500 to-orange-700"
  },
  {
    title: "Quality Assurance",
    description: "Ensuring highest standards in all deliverables through rigorous quality control processes.",
    icon: Award,
    tags: ["Standards Compliance", "Peer Review", "Best Practices"],
    color: "from-emerald-500 to-emerald-700"
  },
  {
    title: "Stakeholder Engagement",
    description: "Facilitating meaningful dialogue between all parties to ensure inclusive solutions.",
    icon: Users,
    tags: ["Community Outreach", "Partnership Building", "Dialogue Facilitation"],
    color: "from-violet-500 to-violet-700"
  }
]

export default function Services() {
  return (
    <section className="py-20 bg-background dark:bg-background">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerContainer}
        >
          <motion.h2 
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-text-primary mb-6"
            variants={fadeInUp}
          >
            Our Comprehensive Services
          </motion.h2>
          <motion.p 
            className="text-lg sm:text-xl text-text-secondary max-w-3xl mx-auto"
            variants={fadeInUp}
          >
            Tailored solutions designed to address your organization's unique challenges and unlock sustainable growth opportunities.
          </motion.p>
        </motion.div>
        
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerContainer}
        >
          {services.map((service, index) => (
            <ServiceCard 
              key={index} 
              title={service.title} 
              description={service.description} 
              icon={service.icon}
              tags={service.tags}
              color={service.color}
              index={index}
            />
          ))}
        </motion.div>
      </div>
    </section>
  )
}