import { withAuth } from 'next-auth/middleware'

export default withAuth(
  function middleware(req) {
    // Add any additional middleware logic here
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        // Define which routes require authentication
        const { pathname } = req.nextUrl
        
        // Public routes that don't require authentication
        const publicRoutes = [
          '/',
          '/search',
          '/categories',
          '/categories/[id]',
          '/app/[id]',
          '/ai-models',
          '/featured',
          '/new-releases',
          '/top-charts',
          '/auth/signin',
          '/auth/signout',
          '/auth/error',
          '/api/auth',
          '/api/apps',
          '/api/categories',
          '/api/search',
          '/api/civitai',
          '/api/rankings'
        ]
        
        // Check if the current path matches any public route pattern
        const isPublicRoute = publicRoutes.some(route => {
          if (route.includes('[') && route.includes(']')) {
            // Handle dynamic routes like [id]
            const routePattern = route.replace(/\[.*?\]/g, '[^/]+')
            const regex = new RegExp(`^${routePattern}$`)
            return regex.test(pathname)
          }
          return pathname === route || pathname.startsWith(route + '/')
        })
        
        // If it's a public route, allow access
        if (isPublicRoute) {
          return true
        }
        
        // For protected routes, require authentication
        return !!token
      },
    },
  }
)

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
