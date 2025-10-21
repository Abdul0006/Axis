import { Card, CardContent } from '@/components/ui/card'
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

interface ServiceCardProps {
  title: string;
  description: string;
  icon?: any; // Lucide icon type
  tags?: string[];
  color?: string;
  index?: number;
}

export default function ServiceCard({ title, description, icon: Icon, tags = [], color = "from-primary to-primary-light", index }: ServiceCardProps) {
  return (
    <motion.div 
      className="group"
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.3 }}
      variants={fadeInUp}
      whileHover={{ y: -10 }}
    >
      <Card className="h-full bg-background-card border border-border dark:border-border shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden rounded-xl">
        <div className={`h-2 bg-gradient-to-r ${color}`}></div>
        <CardContent className="p-6">
          {Icon && (
            <motion.div 
              className="flex justify-center mb-4"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.3, delay: 0.3 }}
            >
              <div className={`p-4 rounded-full bg-gradient-to-br ${color} text-white group-hover:scale-110 transition-transform duration-300`}>
                <Icon className="h-8 w-8" />
              </div>
            </motion.div>
          )}
          <motion.h3 
            className="text-xl font-bold text-text-primary mb-3 text-center"
            variants={fadeInUp}
          >
            {title}
          </motion.h3>
          <motion.p 
            className="text-text-secondary mb-4 text-center"
            variants={fadeInUp}
          >
            {description}
          </motion.p>
          {tags.length > 0 && (
            <motion.div 
              className="flex flex-wrap justify-center gap-2 mb-4"
              variants={fadeInUp}
            >
              {tags.map((tag, tagIndex) => (
                <span 
                  key={tagIndex} 
                  className={`bg-gradient-to-r ${color} text-white text-xs px-3 py-1 rounded-full opacity-80 group-hover:opacity-100 transition-opacity duration-300`}
                >
                  {tag}
                </span>
              ))}
            </motion.div>
          )}
          <motion.div 
            className="text-center"
            variants={fadeInUp}
          >
            <span className="text-primary hover:text-primary-dark font-medium inline-flex items-center cursor-pointer group-hover:underline transition-colors">
              Learn More
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </span>
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  )
}