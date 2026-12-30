import { cookies } from 'next/headers';

import {
  ADMIN_COOKIE,
  isAdminAuthConfigured,
  verifySessionToken,
} from './session-token';

export {
  ADMIN_COOKIE,
  createSessionToken,
  isAdminAuthConfigured,
  sessionCookieOptions,
  verifyAdminPassword,
  verifySessionToken,
} from './session-token';

export async function isAdminAuthenticated(): Promise<boolean> {
  if (!isAdminAuthConfigured()) return false;
  const jar = await cookies();
  return verifySessionToken(jar.get(ADMIN_COOKIE)?.value);
}
