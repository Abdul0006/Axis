import { Metadata } from 'next'
import AnimatePageWrapper from '@/components/animate-page-wrapper'
import BlogCard from '@/components/blog-card'
import JSONLd from '@/components/json-ld'

export const metadata: Metadata = {
  title: 'Blogs - Governance Axis',
  description: 'Insights and perspectives on governance, development, and policy from Governance Axis experts.',
}

// Placeholder blog data
const blogPosts = [
  {
    id: 1,
    title: 'Strengthening Democratic Institutions in Fragile States',
    excerpt: 'Exploring approaches to build resilient democratic systems in challenging political environments.',
    date: 'October 15, 2023',
    readTime: '5 min read',
    author: 'Dr. Sarah Johnson',
    category: 'Governance',
    comments: 12
  },
  {
    id: 2,
    title: 'The Role of Civil Society in Policy Making',
    excerpt: 'How engaging civil society organizations can lead to more inclusive and effective governance.',
    date: 'September 28, 2023',
    readTime: '7 min read',
    author: 'Dr. Ahmed Khan',
    category: 'Civil Society',
    comments: 8
  },
  {
    id: 3,
    title: 'Digital Governance: Opportunities and Challenges',
    excerpt: 'Examining how digital technologies are transforming government-citizen interactions.',
    date: 'August 22, 2023',
    readTime: '6 min read',
    author: 'Prof. Maria Rodriguez',
    category: 'Technology',
    comments: 15
  },
  {
    id: 4,
    title: 'Capacity Building for Sustainable Development',
    excerpt: 'Strategies for building institutional capacity that creates lasting impact.',
    date: 'July 10, 2023',
    readTime: '8 min read',
    author: 'Dr. James Wilson',
    category: 'Capacity Building',
    comments: 9
  },
  {
    id: 5,
    title: 'Inclusive Policy Design: Best Practices',
    excerpt: 'Key principles for designing policies that address the needs of all community members.',
    date: 'June 5, 2023',
    readTime: '5 min read',
    author: 'Dr. Fatima Ahmed',
    category: 'Policy',
    comments: 11
  },
  {
    id: 6,
    title: 'Monitoring and Evaluation for Governance Programs',
    excerpt: 'Effective M&E frameworks that track progress and demonstrate impact in governance initiatives.',
    date: 'May 18, 2023',
    readTime: '6 min read',
    author: 'Dr. Robert Chen',
    category: 'Monitoring',
    comments: 6
  }
]

const blogPageSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "name": "Blogs - Governance Axis",
  "description": "Insights and perspectives on governance, development, and policy from Governance Axis experts.",
  "url": "https://www.governanceaxis.com/blogs",
  "mainEntity": {
    "@type": "Organization",
    "name": "Governance Axis"
  },
  "hasPart": blogPosts.map(post => ({
    "@type": "BlogPosting",
    "name": post.title,
    "description": post.excerpt,
    "datePublished": post.date,
    "author": {
      "@type": "Person",
      "name": post.author
    }
  }))
};

export default function BlogPage() {
  return (
    <>
      <JSONLd json={blogPageSchema} />
      <AnimatePageWrapper>
        <div className="min-h-screen bg-background dark:bg-background py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold text-text-primary mb-4">Insights & Perspectives</h1>
              <p className="text-xl text-text-secondary">Expert insights on governance, development, and policy</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.map((post, index) => (
                <BlogCard 
                  key={post.id} 
                  id={post.id} 
                  title={post.title} 
                  excerpt={post.excerpt} 
                  date={post.date} 
                  readTime={post.readTime}
                  author={post.author}
                  category={post.category}
                  comments={post.comments}
                  index={index}
                />
              ))}
            </div>
            
            <div className="mt-12 text-center">
              <button 
                className="bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-md transition-colors font-medium"
              >
                Load More Articles
              </button>
            </div>
          </div>
        </div>
      </AnimatePageWrapper>
    </>
  )
}