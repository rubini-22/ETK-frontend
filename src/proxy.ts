import { NextResponse, type NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const session = request.cookies.get('etk_session')?.value;
  const role = request.cookies.get('etk_role')?.value;
  const adminRoute = pathname.startsWith('/admin');
  const protectedRoute = pathname === '/recipes' || pathname.startsWith('/profile') || pathname === '/checkout' || adminRoute;

  if (protectedRoute && !session) {
    const url = request.nextUrl.clone();
    url.pathname = '/auth/login';
    url.searchParams.set('redirect', pathname);
    if (adminRoute) url.searchParams.set('role', 'admin');
    return NextResponse.redirect(url);
  }

  if (adminRoute && role !== 'admin') {
    const url = request.nextUrl.clone();
    url.pathname = '/auth/login';
    url.searchParams.set('role', 'admin');
    url.searchParams.set('redirect', pathname);
    return NextResponse.redirect(url);
  }

  const response = NextResponse.next();
  if (protectedRoute) {
    response.headers.set('Cache-Control', 'no-store, max-age=0');
  }
  return response;
}

export const config = {
  matcher: ['/recipes', '/profile/:path*', '/checkout', '/admin/:path*'],
};
