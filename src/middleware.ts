import { type NextRequest } from 'next/server'
import { updateSession } from '@/lib/supabase/middleware'

export async function middleware(request: NextRequest) {
  return await updateSession(request)
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * Feel free to modify this pattern to include more paths.
     */
    '/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|google22e00f88fc8f36a4.html|api/health|privacy|privacy-policy|manifest.webmanifest|manifest.json|sounds/|.*\\.(?:svg|png|jpg|jpeg|gif|webp|mp3|wav|ogg|m4a|ico)$).*)',
  ],
}


