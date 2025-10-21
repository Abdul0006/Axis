'use client';
import { Card, CardContent } from '@/components/ui/card'
import { Search, Users, TrendingUp, Brain, Handshake, Target } from 'lucide-react'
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

const approachItems = [
  {
    title: "Evidence-Based",
    description: "Our solutions are grounded in rigorous research and data-driven insights for informed decision-making.",
    icon: Search,
    color: "from-blue-500 to-blue-700"
  },
  {
    title: "Participatory",
    description: "We engage all stakeholders to ensure solutions are contextually appropriate and inclusive.",
    icon: Users,
    color: "from-purple-500 to-purple-700"
  },
  {
    title: "Results-Driven",
    description: "We focus on measurable outcomes and sustainable impact through targeted interventions.",
    icon: TrendingUp,
    color: "from-green-500 to-green-700"
  },
  {
    title: "Innovative",
    description: "We leverage cutting-edge methodologies and technologies for transformative solutions.",
    icon: Brain,
    color: "from-yellow-500 to-yellow-700"
  },
  {
    title: "Collaborative",
    description: "We work hand-in-hand with partners to co-create solutions that drive real change.",
    icon: Handshake,
    color: "from-pink-500 to-pink-700"
  },
  {
    title: "Targeted",
    description: "We develop precision-focused strategies that address root causes for lasting impact.",
    icon: Target,
    color: "from-indigo-500 to-indigo-700"
  }
]

export default function Approach() {
  return (
    <section className="py-20 bg-background-secondary dark:bg-background-secondary">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerContainer}
        >
          <motion.h2 
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-text-primary mb-4"
            variants={fadeInUp}
          >
            Our Holistic Approach
          </motion.h2>
          <motion.p 
            className="text-base sm:text-lg text-text-secondary max-w-3xl mx-auto"
            variants={fadeInUp}
          >
            Proven methodologies that ensure effective, sustainable, and transformative solutions across diverse contexts.
          </motion.p>
        </motion.div>
        
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerContainer}
        >
          {approachItems.map((item, index) => (
            <motion.div 
              key={index} 
              className="group"
              variants={fadeInUp}
              whileHover={{ y: -10 }}
            >
              <Card className="h-full bg-background-card border border-border dark:border-border shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                <div className={`h-1 bg-gradient-to-r ${item.color}`}></div>
                <CardContent className="p-6 sm:p-8 text-center">
                  <motion.div 
                    className="flex justify-center mb-4"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.3, delay: 0.3 }}
                  >
                    <div className={`p-3 rounded-full bg-gradient-to-r ${item.color} text-white group-hover:scale-110 transition-transform duration-300`}>
                      <item.icon className="h-6 w-6" />
                    </div>
                  </motion.div>
                  <motion.h3 
                    className="text-xl sm:text-2xl font-bold text-primary mb-4"
                    variants={fadeInUp}
                  >
                    {item.title}
                  </motion.h3>
                  <motion.p 
                    className="text-text-secondary"
                    variants={fadeInUp}
                  >
                    {item.description}
                  </motion.p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}