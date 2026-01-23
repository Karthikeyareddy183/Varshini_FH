import { ClerkExpressRequireAuth } from '@clerk/clerk-sdk-node'
import { AppError } from './errorHandler.js'

// Clerk authentication middleware
export const requireAuth = (req, res, next) => {
  // Check if Clerk is configured
  if (!process.env.CLERK_SECRET_KEY) {
    console.warn('⚠️ Clerk not configured. Bypassing auth in development.')
    // In development without Clerk, allow access
    if (process.env.NODE_ENV === 'development') {
      req.auth = { userId: 'dev-user' }
      return next()
    }
    throw new AppError('Authentication not configured', 503, 'AUTH_NOT_CONFIGURED')
  }

  // Use Clerk authentication
  ClerkExpressRequireAuth()(req, res, (err) => {
    if (err) {
      return next(new AppError('Unauthorized', 401, 'UNAUTHORIZED'))
    }
    next()
  })
}

// Optional auth - doesn't require authentication but populates user if available
export const optionalAuth = (req, res, next) => {
  const authHeader = req.headers.authorization

  if (!authHeader) {
    return next()
  }

  // If auth header exists, try to validate
  requireAuth(req, res, next)
}
