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
    <main className="admin-login">
      <div className="admin-login-card admin-panel">
        <p className="admin-eyebrow">Fortune Alebiosu</p>
        <div>
          <h1>Admin login</h1>
          <p className="admin-muted" style={{ marginTop: '0.35rem' }}>
            Protected CMS for portfolio content.
          </p>
        </div>
        {unconfigured ? (
          <p className="admin-alert">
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
