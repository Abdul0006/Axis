'use client';
import { Card, CardContent } from '@/components/ui/card'
import { DollarSign, Award, Lightbulb, TrendingUp, Users, Zap } from 'lucide-react'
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

const whyUsItems = [
  {
    title: "$4B+ Donor Portfolios",
    description: "Extensive experience managing large-scale donor-funded initiatives with proven results.",
    icon: DollarSign,
    stats: "Managed across 15+ countries",
    color: "from-blue-500 to-blue-700"
  },
  {
    title: "Seasoned Leadership",
    description: "Leadership with decades of combined experience in governance and development.",
    icon: Award,
    stats: "50+ years collective expertise",
    color: "from-purple-500 to-purple-700"
  },
  {
    title: "Fresh Perspective",
    description: "Innovative approaches to complex governance challenges.",
    icon: Lightbulb,
    stats: "100+ successful projects",
    color: "from-green-500 to-green-700"
  },
  {
    title: "Results-Driven",
    description: "Focus on measurable outcomes and sustainable impact.",
    icon: TrendingUp,
    stats: "95% client satisfaction rate",
    color: "from-orange-500 to-orange-700"
  },
  {
    title: "Local Expertise",
    description: "Deep understanding of regional contexts with global standards.",
    icon: Users,
    stats: "Teams in 8 countries",
    color: "from-teal-500 to-teal-700"
  },
  {
    title: "Rapid Delivery",
    description: "Efficient implementation with accelerated timelines.",
    icon: Zap,
    stats: "30% faster delivery times",
    color: "from-yellow-500 to-yellow-700"
  }
]

export default function WhyUs() {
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
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-text-primary mb-4"
            variants={fadeInUp}
          >
            Why Governance Axis?
          </motion.h2>
          <motion.p 
            className="text-base sm:text-lg text-text-secondary max-w-3xl mx-auto"
            variants={fadeInUp}
          >
            Proven track record of delivering impactful solutions across diverse contexts.
          </motion.p>
        </motion.div>
        
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerContainer}
        >
          {whyUsItems.map((item, index) => (
            <motion.div 
              key={index} 
              className="group"
              variants={fadeInUp}
              whileHover={{ y: -10 }}
            >
              <Card className="h-full bg-gradient-to-br from-background-card to-background-secondary border border-border dark:border-border shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                <div className={`h-2 bg-gradient-to-r ${item.color}`}></div>
                <CardContent className="p-6 sm:p-8 relative">
                  <div 
                    className="absolute -top-6 -right-6 opacity-10 group-hover:opacity-20 transition-opacity duration-300"
                  >
                    <item.icon className="h-24 w-24 text-primary" />
                  </div>
                  <motion.div 
                    className="flex justify-center mb-4"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.3, delay: 0.3 }}
                  >
                    <div className={`p-3 rounded-full bg-gradient-to-r ${item.color} text-white group-hover:scale-110 transition-transform duration-300`}>
                      <item.icon className="h-8 w-8" />
                    </div>
                  </motion.div>
                  <motion.h3 
                    className="text-xl sm:text-2xl font-bold text-primary mb-4"
                    variants={fadeInUp}
                  >
                    {item.title}
                  </motion.h3>
                  <motion.p 
                    className="text-text-secondary mb-4"
                    variants={fadeInUp}
                  >
                    {item.description}
                  </motion.p>
                  <motion.div 
                    className="text-center"
                    variants={fadeInUp}
                  >
                    <span className="inline-block bg-primary/20 text-primary text-sm font-bold px-3 py-1 rounded-full">
                      {item.stats}
                    </span>
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}