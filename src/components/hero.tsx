'use client';

import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import Link from 'next/link'
import { ArrowRight, Zap } from 'lucide-react'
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

export default function Hero() {
  return (
    <section className="pt-32 pb-20 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-background to-background-secondary dark:from-background dark:to-background-secondary"></div>
        
        {/* Animated floating shapes */}
        <motion.div 
          className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl"
          animate={{ 
            scale: [1, 1.1, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ 
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute bottom-1/3 right-1/4 w-72 h-72 bg-teal-500/10 rounded-full blur-3xl"
          animate={{ 
            scale: [1, 1.1, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ 
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />
        <motion.div 
          className="absolute top-1/3 right-1/3 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl"
          animate={{ 
            scale: [1, 1.1, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ 
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />
      </div>
      
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto text-center relative">
          <motion.div 
            className="relative"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerContainer}
          >
            <motion.h1 
              className="text-4xl md:text-5xl lg:text-7xl font-bold mb-6 text-text-primary"
              variants={fadeInUp}
            >
              Designing Solutions <span className="text-primary">That Deliver</span>
            </motion.h1>
            <motion.p 
              className="text-lg sm:text-xl md:text-3xl text-text-secondary mb-10 max-w-4xl mx-auto"
              variants={fadeInUp}
            >
              Locally-Led Solutions. <span className="text-primary font-semibold">Global Standards.</span> Lasting Impact.
            </motion.p>
            
            <motion.div 
              className="flex flex-col sm:flex-row justify-center gap-4 mb-16"
              variants={fadeInUp}
            >
              <Link href="/contact">
                <Button 
                  size="lg" 
                  className="text-base sm:text-lg px-8 sm:px-10 py-4 bg-primary hover:bg-primary-dark text-white flex items-center"
                >
                  Get Quote <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/projects">
                <Button 
                  variant="outline"
                  size="lg" 
                  className="text-base sm:text-lg px-8 sm:px-10 py-4 border-2 border-primary text-primary hover:bg-primary hover:text-white flex items-center"
                >
                  View Projects <Zap className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </motion.div>
            
            <motion.div 
              className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto"
              variants={staggerContainer}
            >
              {/* Stats card 1 - $4B+ Managed */}
              <motion.div 
                className="group"
                variants={fadeInUp}
                whileHover={{ y: -10 }}
              >
                <Card className="h-full bg-gradient-to-br from-background-card to-background-secondary border border-border dark:border-border shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                  <div className="h-2 bg-gradient-to-r from-blue-500 to-blue-700"></div>
                  <CardContent className="p-6 sm:p-8 relative text-center">
                    <div 
                      className="absolute -top-6 -right-6 opacity-10 group-hover:opacity-20 transition-opacity duration-300"
                    >
                      <div className="h-24 w-24 text-primary">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                    </div>
                    <motion.div 
                      className="flex justify-center mb-4"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.3, delay: 0.3 }}
                    >
                      <div className="p-3 rounded-full bg-gradient-to-r from-blue-500 to-blue-700 text-white group-hover:scale-110 transition-transform duration-300">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                    </motion.div>
                    <motion.h3 
                      className="text-xl font-bold text-primary mb-2"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.5, delay: 0.4 }}
                    >
                      $4B+ Managed
                    </motion.h3>
                    <motion.p 
                      className="text-text-secondary"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.5, delay: 0.5 }}
                    >
                      Donor Portfolios
                    </motion.p>
                  </CardContent>
                </Card>
              </motion.div>
              
              {/* Stats card 2 - 20+ Years */}
              <motion.div 
                className="group"
                variants={fadeInUp}
                whileHover={{ y: -10 }}
              >
                <Card className="h-full bg-gradient-to-br from-background-card to-background-secondary border border-border dark:border-border shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                  <div className="h-2 bg-gradient-to-r from-purple-500 to-purple-700"></div>
                  <CardContent className="p-6 sm:p-8 relative text-center">
                    <div 
                      className="absolute -top-6 -right-6 opacity-10 group-hover:opacity-20 transition-opacity duration-300"
                    >
                      <div className="h-24 w-24 text-primary">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                    </div>
                    <motion.div 
                      className="flex justify-center mb-4"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.3, delay: 0.3 }}
                    >
                      <div className="p-3 rounded-full bg-gradient-to-r from-purple-500 to-purple-700 text-white group-hover:scale-110 transition-transform duration-300">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                    </motion.div>
                    <motion.h3 
                      className="text-xl font-bold text-primary mb-2"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.5, delay: 0.4 }}
                    >
                      20+ Years
                    </motion.h3>
                    <motion.p 
                      className="text-text-secondary"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.5, delay: 0.5 }}
                    >
                      Experience
                    </motion.p>
                  </CardContent>
                </Card>
              </motion.div>
              
              {/* Stats card 3 - 100+ Projects */}
              <motion.div 
                className="group"
                variants={fadeInUp}
                whileHover={{ y: -10 }}
              >
                <Card className="h-full bg-gradient-to-br from-background-card to-background-secondary border border-border dark:border-border shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                  <div className="h-2 bg-gradient-to-r from-green-500 to-green-700"></div>
                  <CardContent className="p-6 sm:p-8 relative text-center">
                    <div 
                      className="absolute -top-6 -right-6 opacity-10 group-hover:opacity-20 transition-opacity duration-300"
                    >
                      <div className="h-24 w-24 text-primary">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                        </svg>
                      </div>
                    </div>
                    <motion.div 
                      className="flex justify-center mb-4"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.3, delay: 0.3 }}
                    >
                      <div className="p-3 rounded-full bg-gradient-to-r from-green-500 to-green-700 text-white group-hover:scale-110 transition-transform duration-300">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                        </svg>
                      </div>
                    </motion.div>
                    <motion.h3 
                      className="text-xl font-bold text-primary mb-2"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.5, delay: 0.4 }}
                    >
                      100+
                    </motion.h3>
                    <motion.p 
                      className="text-text-secondary"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.5, delay: 0.5 }}
                    >
                      Successful Projects
                    </motion.p>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}