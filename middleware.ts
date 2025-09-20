import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'

export default auth((req) => {
  const { pathname } = req.nextUrl
  
  // Skip middleware for static files and API routes that don't need sessions
  if (
    pathname.startsWith('/_next/') ||
    pathname.startsWith('/api/cache-') ||
    pathname.startsWith('/api/civitai') ||
    pathname.startsWith('/api/search') ||
    pathname.startsWith('/api/rankings') ||
    pathname.startsWith('/api/auth') || // NextAuth routes
    pathname.includes('.') // static files
  ) {
    return NextResponse.next()
  }
  
  // For local deployment, let API routes handle session creation
  // This middleware just passes through requests
  return NextResponse.next()
})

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
