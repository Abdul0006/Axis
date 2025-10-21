'use client'
import { motion } from 'framer-motion'

interface AnimatePageWrapperProps {
  children: React.ReactNode;
}

const AnimatePageWrapper: React.FC<AnimatePageWrapperProps> = ({ children }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {children}
    </motion.div>
  )
}

export default AnimatePageWrapper