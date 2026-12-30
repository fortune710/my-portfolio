import { NextResponse, type NextRequest } from 'next/server';

import { ADMIN_COOKIE, verifySessionToken } from '@/lib/auth/session-token';

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (!pathname.startsWith('/admin') && !pathname.startsWith('/api/admin')) {
    return NextResponse.next();
  }

  // Login page and login action stay public.
  if (
    pathname === '/admin/login' ||
    pathname.startsWith('/api/admin/login') ||
    pathname.startsWith('/api/admin/logout')
  ) {
    return NextResponse.next();
  }

  const passwordConfigured = Boolean(process.env.ADMIN_PASSWORD?.trim());
  const secretConfigured = Boolean(process.env.ADMIN_SESSION_SECRET?.trim());

  if (!passwordConfigured || !secretConfigured) {
    if (pathname.startsWith('/api/')) {
      return NextResponse.json(
        { error: 'Admin auth is not configured on this deployment.' },
        { status: 503 },
      );
    }
    const url = request.nextUrl.clone();
    url.pathname = '/admin/login';
    url.searchParams.set('error', 'unconfigured');
    return NextResponse.redirect(url);
  }

  const token = request.cookies.get(ADMIN_COOKIE)?.value;
  if (!(await verifySessionToken(token))) {
    if (pathname.startsWith('/api/')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const url = request.nextUrl.clone();
    url.pathname = '/admin/login';
    url.searchParams.set('next', pathname);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/api/admin/:path*'],
};
