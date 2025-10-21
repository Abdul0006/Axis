'use client';
import { Card, CardContent } from '@/components/ui/card'
import { Users, TrendingUp, Award } from 'lucide-react'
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

const clients = [
  {
    id: 1,
    name: 'USAID',
    projects: '$143M Pakistan Reading Project',
    icon: Users,
    color: "from-blue-500 to-blue-700"
  },
  {
    id: 2,
    name: 'World Bank',
    projects: 'Khyber Pakhtunkhwa Reconstruction Program',
    icon: TrendingUp,
    color: "from-purple-500 to-purple-700"
  },
  {
    id: 3,
    name: 'UNDP',
    projects: 'Digital Governance Platform for Punjab',
    icon: Award,
    color: "from-green-500 to-green-700"
  },
  {
    id: 4,
    name: 'DFID',
    projects: 'Democratic Accountability Initiative',
    icon: Users,
    color: "from-orange-500 to-orange-700"
  },
  {
    id: 5,
    name: 'EU',
    projects: 'Climate-Resilient Agriculture Program',
    icon: TrendingUp,
    color: "from-teal-500 to-teal-700"
  },
  {
    id: 6,
    name: 'Government of Pakistan',
    projects: 'Women’s Political Participation Project',
    icon: Award,
    color: "from-yellow-500 to-yellow-700"
  }
]

export default function SatisfiedClients() {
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
            Trusted by Leading Organizations
          </motion.h2>
          <motion.p 
            className="text-base sm:text-lg text-text-secondary max-w-2xl mx-auto"
            variants={fadeInUp}
          >
            Satisfied clients who have experienced our approach and expertise firsthand.
          </motion.p>
        </motion.div>
        
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerContainer}
        >
          {clients.map((client, index) => (
            <motion.div 
              key={client.id} 
              className="group"
              variants={fadeInUp}
              whileHover={{ y: -10 }}
            >
              <Card className="h-full bg-gradient-to-br from-background-card to-background-secondary border border-border dark:border-border shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                <div className={`h-2 bg-gradient-to-r ${client.color}`}></div>
                <CardContent className="p-6 sm:p-8 relative text-center">
                  <div 
                    className="absolute -top-6 -right-6 opacity-10 group-hover:opacity-20 transition-opacity duration-300"
                  >
                    <client.icon className="h-24 w-24 text-primary" />
                  </div>
                  <motion.div 
                    className="flex justify-center mb-4"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.3, delay: 0.3 }}
                  >
                    <div className={`p-3 rounded-full bg-gradient-to-r ${client.color} text-white group-hover:scale-110 transition-transform duration-300`}>
                      <client.icon className="h-8 w-8" />
                    </div>
                  </motion.div>
                  <motion.h3 
                    className="text-xl sm:text-2xl font-bold text-primary mb-4"
                    variants={fadeInUp}
                  >
                    {client.name}
                  </motion.h3>
                  <motion.p 
                    className="text-text-secondary"
                    variants={fadeInUp}
                  >
                    {client.projects}
                  </motion.p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
        
        <motion.div 
          className="mt-16 text-center"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeInUp}
        >
          <div className="inline-flex items-center bg-primary/20 text-primary px-6 py-3 rounded-full">
            <Users className="h-5 w-5 mr-2" />
            <span className="font-bold">400+ Satisfied Clients Worldwide</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}