import { NextResponse } from 'next/server';
import { NextRequest } from 'next/server';

const publicRoutes = [
  '/login',
  '/register',
  '/forgot-password',
  '/reset-password',

];

export async function proxy(request : NextRequest) {
  const { pathname } = request.nextUrl;

  // Get token from cookies (matches your backend cookie name)
  const token = request.cookies.get('token')?.value;

  // Check if current route is public
  const isPublicRoute = publicRoutes.some(route => {
    // Exact match or starts with for nested routes
    if (route.includes('*')) {
      const pattern = route.replace('*', '.*');
      return new RegExp(pattern).test(pathname);
    }
    return pathname === route || pathname.startsWith(`${route}/`);
  });

  // API route handling
  const isApiRoute = pathname.startsWith('/api/');

  // 1. If user is NOT logged in and trying to access protected route
  if (!token && !isPublicRoute) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('callbackUrl', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // 2. If user IS logged in and trying to access auth pages
  if (token && (pathname === '/login' || pathname === '/register')) {
    return NextResponse.redirect(new URL('/user', request.url));
  }

  // 3. For protected API routes, verify token with backend
  if (isApiRoute && !isPublicRoute) {
    try {
      // Forward the cookie to backend for verification
      const verifyResponse = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/auth/verify`, {
        headers: {
          Cookie: `token=${token}`,
          Authorization: `Bearer ${token}`,
        },
        credentials: 'include',
      });

      if (!verifyResponse.ok) {
        // Token invalid, clear cookie and redirect to login
        const response = NextResponse.redirect(new URL('/login', request.url));
        response.cookies.delete('token');
        return response;
      }
    } catch (error) {
      console.error('Token verification failed:', error);
      const response = NextResponse.redirect(new URL('/login', request.url));
      response.cookies.delete('token');
      return response;
    }
  }

  // Clone request headers and add user context if needed
  const requestHeaders = new Headers(request.headers);
  if (token) {
    requestHeaders.set('x-auth-token', token);
  }

  const response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
};
