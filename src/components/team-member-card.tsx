'use client';
import { Card, CardContent } from '@/components/ui/card'
import { Mail, Phone, Linkedin, Twitter, User } from 'lucide-react'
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

interface TeamMemberCardProps {
  id: number;
  name: string;
  position: string;
  bio: string;
  email: string;
  phone: string;
  linkedin: string;
  twitter: string;
  expertise: string[];
  index?: number;
}

export default function TeamMemberCard({ id, name, position, bio, email, phone, linkedin, twitter, expertise, index }: TeamMemberCardProps) {
  return (
    <motion.div 
      className="group"
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.3 }}
      variants={fadeInUp}
      whileHover={{ y: -10 }}
    >
      <Card className="h-full bg-gradient-to-br from-background-card to-background-secondary border border-border dark:border-border shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
        <div className="h-2 bg-gradient-to-r from-teal-500 to-teal-700"></div>
        <CardContent className="p-6 sm:p-8 relative">
          <div 
            className="absolute -top-6 -right-6 opacity-10 group-hover:opacity-20 transition-opacity duration-300"
          >
            <User className="h-24 w-24 text-primary" />
          </div>
          <motion.div 
            className="flex justify-center mb-4"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3, delay: 0.3 }}
          >
            <div className="p-3 rounded-full bg-gradient-to-r from-teal-500 to-teal-700 text-white group-hover:scale-110 transition-transform duration-300">
              <User className="h-8 w-8" />
            </div>
          </motion.div>
          <motion.h3 
            className="text-xl font-bold text-text-primary mb-1 text-center"
            variants={fadeInUp}
          >
            {name}
          </motion.h3>
          <motion.p 
            className="text-primary font-medium mb-3 text-center"
            variants={fadeInUp}
          >
            {position}
          </motion.p>
          <motion.p 
            className="text-text-secondary mb-4 text-center"
            variants={fadeInUp}
          >
            {bio}
          </motion.p>
          
          <motion.div 
            className="flex justify-center space-x-4 mb-4"
            variants={fadeInUp}
          >
            <a href={`mailto:${email}`} className="text-text-secondary hover:text-primary">
              <Mail className="h-5 w-5" />
            </a>
            <a href={`tel:${phone}`} className="text-text-secondary hover:text-primary">
              <Phone className="h-5 w-5" />
            </a>
            <a href={linkedin} target="_blank" rel="noopener noreferrer" className="text-text-secondary hover:text-primary">
              <Linkedin className="h-5 w-5" />
            </a>
            <a href={twitter} target="_blank" rel="noopener noreferrer" className="text-text-secondary hover:text-primary">
              <Twitter className="h-5 w-5" />
            </a>
          </motion.div>
          
          <motion.div 
            className="flex flex-wrap justify-center gap-2"
            variants={fadeInUp}
          >
            {expertise.map((skill, skillIndex) => (
              <span 
                key={skillIndex} 
                className="bg-primary/20 text-primary text-xs px-3 py-1 rounded-full"
              >
                {skill}
              </span>
            ))}
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  )
}