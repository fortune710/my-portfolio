import { redirect } from 'next/navigation';

import { isAdminAuthenticated } from '@/lib/auth/session';

/** Throw if the caller is not an authenticated admin (for server actions / route handlers). */
export async function requireAdminSession(): Promise<void> {
  if (!(await isAdminAuthenticated())) {
    throw new Error('Unauthorized');
  }
}

/** Redirect unauthenticated users away from admin UI layouts. */
export async function requireAdminPage(nextPath = '/admin'): Promise<void> {
  if (!(await isAdminAuthenticated())) {
    redirect(`/admin/login?next=${encodeURIComponent(nextPath)}`);
  }
}
