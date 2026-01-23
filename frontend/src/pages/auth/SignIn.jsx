import { SignIn } from '@clerk/clerk-react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import SEO from '../../components/ui/SEO'

export default function SignInPage() {
  return (
    <>
      <SEO
        title="Admin Sign In"
        description="Sign in to Varshini Farm House admin panel."
      />

      <div className="min-h-screen bg-neutral-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          {/* Logo */}
          <Link to="/" className="flex items-center justify-center gap-2 mb-8">
            <div className="w-12 h-12 bg-primary-500 rounded-full flex items-center justify-center">
              <span className="text-white font-serif font-bold text-xl">V</span>
            </div>
            <div>
              <span className="font-serif font-bold text-xl text-primary-500">
                Varshini
              </span>
              <span className="font-serif text-xl text-gray-700 ml-1">
                Farm House
              </span>
            </div>
          </Link>

          {/* Sign In Form */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h1 className="heading-3 text-center mb-2">Admin Sign In</h1>
            <p className="text-gray-600 text-center text-sm mb-8">
              Sign in to access the admin dashboard
            </p>

            <SignIn
              appearance={{
                elements: {
                  rootBox: 'w-full',
                  card: 'shadow-none p-0',
                  headerTitle: 'hidden',
                  headerSubtitle: 'hidden',
                  socialButtonsBlockButton:
                    'border-gray-200 hover:bg-gray-50 transition-colors',
                  formButtonPrimary:
                    'bg-primary-500 hover:bg-primary-600 text-sm normal-case',
                  footerActionLink: 'text-primary-500 hover:text-primary-600',
                },
              }}
              redirectUrl="/admin"
              signUpUrl="/sign-up"
            />
          </div>

          {/* Back to Site */}
          <p className="text-center mt-6 text-sm text-gray-500">
            <Link to="/" className="text-primary-500 hover:underline">
              ← Back to website
            </Link>
          </p>
        </motion.div>
      </div>
    </>
  )
}
