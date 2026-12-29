import { NextResponse } from 'next/server';

import {
  createSessionToken,
  isAdminAuthConfigured,
  sessionCookieOptions,
  verifyAdminPassword,
} from '@/lib/auth/session';

export async function POST(request: Request) {
  if (!isAdminAuthConfigured()) {
    return NextResponse.json(
      { error: 'Admin auth is not configured.' },
      { status: 503 },
    );
  }

  let password = '';
  const contentType = request.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    const body = (await request.json()) as { password?: string };
    password = body.password?.toString() || '';
  } else {
    const form = await request.formData();
    password = form.get('password')?.toString() || '';
  }

  if (!verifyAdminPassword(password)) {
    return NextResponse.json({ error: 'Invalid password' }, { status: 401 });
  }

  const token = await createSessionToken();
  const response = NextResponse.json({ ok: true });
  const cookie = sessionCookieOptions(token);
  response.cookies.set(cookie.name, cookie.value, cookie);
  return response;
}
