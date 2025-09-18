import { NextRequest, NextResponse } from 'next/server'

const SESSION_COOKIE_NAME = 'dreamapps-session'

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
  
  // For local deployment, create a simple session cookie if none exists
  const sessionId = req.cookies.get(SESSION_COOKIE_NAME)?.value
  
  if (!sessionId) {
    // For local deployment, create a simple session cookie
    // The actual session will be created in the API routes where database access is available
    const newSessionId = crypto.randomUUID()
    const response = NextResponse.next()
    response.cookies.set(SESSION_COOKIE_NAME, newSessionId, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 30 * 24 * 60 * 60, // 30 days
      path: '/',
    })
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
