'use client';
import { Card, CardContent } from '@/components/ui/card'
import Link from 'next/link'
import { Calendar, Clock, User } from 'lucide-react'
import BlogCard from '@/components/blog-card'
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

// Placeholder blog data
const latestBlogs = [
  {
    id: 1,
    title: 'Strengthening Democratic Institutions in Fragile States',
    excerpt: 'Exploring approaches to build resilient democratic systems in challenging political environments.',
    date: 'Oct 15, 2023',
    readTime: '5 min read',
    author: 'Dr. Sarah Johnson',
    category: 'Governance',
    comments: 12
  },
  {
    id: 2,
    title: 'The Role of Civil Society in Policy Making',
    excerpt: 'How engaging civil society organizations can lead to more inclusive and effective governance.',
    date: 'Sep 28, 2023',
    readTime: '7 min read',
    author: 'Dr. Ahmed Khan',
    category: 'Civil Society',
    comments: 8
  },
  {
    id: 3,
    title: 'Digital Governance: Opportunities and Challenges',
    excerpt: 'Examining how digital technologies are transforming government-citizen interactions.',
    date: 'Aug 22, 2023',
    readTime: '6 min read',
    author: 'Prof. Maria Rodriguez',
    category: 'Technology',
    comments: 15
  }
]

export default function LatestBlogs() {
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
            Latest Insights
          </motion.h2>
          <motion.p 
            className="text-base sm:text-lg text-text-secondary max-w-2xl mx-auto"
            variants={fadeInUp}
          >
            Expert insights on governance, development, and policy from Governance Axis experts.
          </motion.p>
        </motion.div>
        
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerContainer}
        >
          {latestBlogs.map((blog, index) => (
            <BlogCard 
              key={blog.id} 
              id={blog.id} 
              title={blog.title} 
              excerpt={blog.excerpt} 
              date={blog.date} 
              readTime={blog.readTime}
              author={blog.author}
              category={blog.category}
              comments={blog.comments}
              index={index}
            />
          ))}
        </motion.div>
        
        <motion.div 
          className="mt-12 text-center"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeInUp}
        >
          <Link 
            href="/blogs" 
            className="inline-flex items-center text-primary hover:text-primary-dark font-medium"
          >
            View All Articles
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}