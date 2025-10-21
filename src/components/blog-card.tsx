'use client';
import { Card, CardContent } from '@/components/ui/card'
import { Calendar, Clock, MessageCircle, User } from 'lucide-react'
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

interface BlogCardProps {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  author?: string;
  category?: string;
  comments?: number;
  index?: number;
}

export default function BlogCard({ id, title, excerpt, date, readTime, author, category, comments, index }: BlogCardProps) {
  return (
    <motion.div 
      className="group"
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.3 }}
      variants={fadeInUp}
      whileHover={{ y: -10 }}
    >
      <Card className="h-full bg-background-card border border-border dark:border-border shadow-md hover:shadow-lg transition-shadow">
        <CardContent className="p-6">
          <motion.div 
            className="flex justify-between items-center mb-2"
            variants={fadeInUp}
          >
            <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded-full">{category}</span>
            <span className="text-sm text-primary font-medium flex items-center">
              <Calendar className="h-4 w-4 mr-1" /> {date}
            </span>
          </motion.div>
          <motion.h3 
            className="text-xl font-bold text-text-primary mb-3"
            variants={fadeInUp}
          >
            {title}
          </motion.h3>
          <motion.p 
            className="text-text-secondary mb-4"
            variants={fadeInUp}
          >
            {excerpt}
          </motion.p>
          <motion.div 
            className="flex justify-between items-center text-sm text-text-secondary"
            variants={fadeInUp}
          >
            <div className="flex items-center">
              <User className="h-4 w-4 mr-1" />
              <span>{author}</span>
            </div>
            <div className="flex space-x-4">
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-1" />
                <span>{readTime}</span>
              </div>
              <div className="flex items-center">
                <MessageCircle className="h-4 w-4 mr-1" />
                <span>{comments}</span>
              </div>
            </div>
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  )
}