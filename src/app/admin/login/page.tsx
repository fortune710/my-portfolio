import { redirect } from 'next/navigation';

import { isAdminAuthConfigured, isAdminAuthenticated } from '@/lib/auth/session';

import { LoginForm } from './login-form';

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: { next?: string; error?: string };
}) {
  if (await isAdminAuthenticated()) {
    redirect(searchParams.next || '/admin');
  }

  const unconfigured = searchParams.error === 'unconfigured' || !isAdminAuthConfigured();

  return (
    <main className="min-h-screen bg-zinc-50 flex items-center justify-center p-6">
      <div className="w-full max-w-sm space-y-4 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
        <div>
          <h1 className="text-xl font-semibold text-zinc-900">Admin login</h1>
          <p className="text-sm text-zinc-500 mt-1">
            Protected CMS for portfolio content.
          </p>
        </div>
        {unconfigured ? (
          <p className="text-sm text-amber-800 bg-amber-50 border border-amber-200 rounded-md p-3">
            Admin auth is not configured. Set <code>ADMIN_PASSWORD</code> and{' '}
            <code>ADMIN_SESSION_SECRET</code> in the server environment.
          </p>
        ) : (
          <LoginForm nextPath={searchParams.next || '/admin'} />
        )}
      </div>
    </main>
  );
}
