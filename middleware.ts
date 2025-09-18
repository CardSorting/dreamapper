import { NextRequest, NextResponse } from 'next/server'
import { validateSessionFromRequest, initializeLocalSession, setSessionCookie } from '@/lib/session'

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl
  
  // Skip middleware for static files and API routes that don't need sessions
  if (
    pathname.startsWith('/_next/') ||
    pathname.startsWith('/api/cache-') ||
    pathname.startsWith('/api/civitai') ||
    pathname.startsWith('/api/search') ||
    pathname.startsWith('/api/rankings') ||
    pathname.includes('.') // static files
  ) {
    return NextResponse.next()
  }
  
  // For local deployment, auto-initialize session if none exists
  const session = await validateSessionFromRequest(req)
  
  if (!session) {
    // Create a new session for local deployment
    const newSession = await initializeLocalSession()
    const response = NextResponse.next()
    setSessionCookie(response, newSession.id)
    return response
  }
  
  return NextResponse.next()
}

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
