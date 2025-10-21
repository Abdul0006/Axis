'use client';
import { Card, CardContent } from '@/components/ui/card'
import { Handshake, Globe, Building, Users } from 'lucide-react'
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

const partners = [
  {
    id: 1,
    name: 'World Bank',
    description: 'Global partnership for sustainable development solutions.',
    icon: Globe,
    color: "from-blue-500 to-blue-700"
  },
  {
    id: 2,
    name: 'USAID',
    description: 'Leading international development agency.',
    icon: Building,
    color: "from-purple-500 to-purple-700"
  },
  {
    id: 3,
    name: 'UNDP',
    description: 'United Nations development programme.',
    icon: Users,
    color: "from-green-500 to-green-700"
  },
  {
    id: 4,
    name: 'DFID',
    description: 'UK Department for International Development.',
    icon: Handshake,
    color: "from-orange-500 to-orange-700"
  },
  {
    id: 5,
    name: 'EU',
    description: 'European Union development cooperation.',
    icon: Globe,
    color: "from-teal-500 to-teal-700"
  },
  {
    id: 6,
    name: 'Government of Pakistan',
    description: 'Federal and provincial government partnerships.',
    icon: Building,
    color: "from-yellow-500 to-yellow-700"
  }
]

export default function OurPartners() {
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
            Our Strategic Partners
          </motion.h2>
          <motion.p 
            className="text-base sm:text-lg text-text-secondary max-w-2xl mx-auto"
            variants={fadeInUp}
          >
            Collaborating with leading organizations to deliver impactful solutions.
          </motion.p>
        </motion.div>
        
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerContainer}
        >
          {partners.map((partner, index) => (
            <motion.div 
              key={partner.id} 
              className="group"
              variants={fadeInUp}
              whileHover={{ y: -10 }}
            >
              <Card className="h-full bg-gradient-to-br from-background-card to-background-secondary border border-border dark:border-border shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                <div className={`h-2 bg-gradient-to-r ${partner.color}`}></div>
                <CardContent className="p-6 sm:p-8 relative text-center">
                  <div 
                    className="absolute -top-6 -right-6 opacity-10 group-hover:opacity-20 transition-opacity duration-300"
                  >
                    <partner.icon className="h-24 w-24 text-primary" />
                  </div>
                  <motion.div 
                    className="flex justify-center mb-4"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.3, delay: 0.3 }}
                  >
                    <div className={`p-3 rounded-full bg-gradient-to-r ${partner.color} text-white group-hover:scale-110 transition-transform duration-300`}>
                      <partner.icon className="h-8 w-8" />
                    </div>
                  </motion.div>
                  <motion.h3 
                    className="text-xl sm:text-2xl font-bold text-primary mb-3"
                    variants={fadeInUp}
                  >
                    {partner.name}
                  </motion.h3>
                  <motion.p 
                    className="text-text-secondary"
                    variants={fadeInUp}
                  >
                    {partner.description}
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
            <Handshake className="h-5 w-5 mr-2" />
            <span className="font-bold">50+ Strategic Partnerships Globally</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}