'use client'

import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { BookOpen, Target, Globe, Users, BarChart3, Briefcase } from 'lucide-react'

interface ProjectCardProps {
  id: number
  title: string
  description: string
  technologies: string[]
  icon: string
  index?: number
}

export default function ProjectCard({
  id,
  title,
  description,
  technologies,
  icon,
  index = 0,
}: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 40 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.5,
        ease: 'easeOut',
        delay: index * 0.1,
      }}
    >
      <motion.div
        whileHover={{
          y: -6,
          scale: 1.03,
          transition: { duration: 0.3 },
        }}
        className="relative group"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/25 to-accent/25 rounded-2xl blur-xl opacity-0 group-hover:opacity-70 transition duration-500" />
        <Card className="relative overflow-hidden bg-background-card/90 dark:bg-background-card/60 backdrop-blur-sm border border-border/60 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
          <CardContent className="p-8">
            <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 mb-6 group-hover:bg-primary/20 transition">
              {icon === 'BookOpen' && <BookOpen className="h-8 w-8 text-primary" />}
              {icon === 'Target' && <Target className="h-8 w-8 text-primary" />}
              {icon === 'Globe' && <Globe className="h-8 w-8 text-primary" />}
              {icon === 'Users' && <Users className="h-8 w-8 text-primary" />}
              {icon === 'BarChart3' && <BarChart3 className="h-8 w-8 text-primary" />}
              {icon === 'Briefcase' && <Briefcase className="h-8 w-8 text-primary" />}
            </div>
            <h3 className="text-xl font-semibold text-text-primary mb-3 group-hover:text-primary transition-colors">
              {title}
            </h3>
            <p className="text-text-secondary leading-relaxed">{description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {technologies.map((tech, idx) => (
                <span 
                  key={idx}
                  className="text-xs px-2 py-1 bg-primary/10 dark:bg-primary/20 rounded-full text-primary"
                >
                  {tech}
                </span>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  )
}
