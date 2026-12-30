import { requireAdminPage } from '@/lib/auth/require-admin';
import { isMongoConfigured } from '@/lib/db/mongodb';
import { isR2Configured } from '@/lib/storage/r2';

import { AdminTabs } from './admin-tabs';

export const dynamic = 'force-dynamic';

export default async function AdminCmsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireAdminPage('/admin');
  const mongoOk = isMongoConfigured();
  const r2Ok = isR2Configured();

  return (
    <main className="admin-cms">
      <header className="admin-topbar">
        <div className="admin-topbar-brand">
          <p className="admin-eyebrow">Workshop</p>
          <h1>Portfolio CMS</h1>
        </div>
        <div className="admin-topbar-meta">
          <span>MongoDB: {mongoOk ? 'configured' : 'missing URI'}</span>
          <span>R2: {r2Ok ? 'configured' : 'not configured'}</span>
          <form action="/api/admin/logout" method="post">
            <button type="submit" className="btn btn-sm">
              Log out
            </button>
          </form>
        </div>
      </header>
      {!mongoOk ? (
        <p className="admin-alert" style={{ margin: '0.75rem 1.1rem 0' }}>
          Writes require <code>MONGO_URI</code> or <code>MONGODB_URI</code>. Public site falls
          back to static content until <code>portfolio_*</code> collections are seeded.
        </p>
      ) : null}
      <AdminTabs />
      <div className="admin-main">{children}</div>
    </main>
  );
}
