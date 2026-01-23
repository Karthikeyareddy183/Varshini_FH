import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home, ArrowLeft } from 'lucide-react'
import SEO from '../components/ui/SEO'
import Button from '../components/ui/Button'

export default function NotFound() {
  return (
    <>
      <SEO
        title="Page Not Found"
        description="The page you're looking for doesn't exist."
      />

      <div className="min-h-screen flex items-center justify-center bg-neutral-50 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-md"
        >
          <div className="text-9xl font-serif font-bold text-primary-500 mb-4">
            404
          </div>
          <h1 className="heading-2 mb-4">Page Not Found</h1>
          <p className="text-body mb-8">
            Oops! It seems like you've wandered off the beaten path. The page you're
            looking for doesn't exist or has been moved.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button to="/" variant="primary" icon={Home}>
              Go Home
            </Button>
            <Button
              onClick={() => window.history.back()}
              variant="outline"
              icon={ArrowLeft}
            >
              Go Back
            </Button>
          </div>
        </motion.div>
      </div>
    </>
  )
}
