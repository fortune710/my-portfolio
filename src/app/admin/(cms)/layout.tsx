import { Plus } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import { requireAdminPage } from '@/lib/auth/require-admin';
import { getProjects } from '@/lib/content/repository';
import { isMongoConfigured } from '@/lib/db/mongodb';
import { isR2Configured } from '@/lib/storage/r2';

import CreateProjectDialog from './create-project';

export const dynamic = 'force-dynamic';

export default async function AdminCmsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireAdminPage('/admin');
  const projects = await getProjects().catch(() => []);
  const mongoOk = isMongoConfigured();
  const r2Ok = isR2Configured();

  return (
    <main className="admin-cms">
      <aside className="admin-sidebar">
        <div className="admin-sidebar-head">
          <div>
            <p className="admin-eyebrow">Workshop</p>
            <h1>Portfolio CMS</h1>
          </div>
          <form action="/api/admin/logout" method="post">
            <button type="submit" className="btn btn-sm">
              Log out
            </button>
          </form>
        </div>
        <div className="admin-status">
          <p>MongoDB: {mongoOk ? 'configured' : 'missing MONGO_URI / MONGODB_URI'}</p>
          <p>R2: {r2Ok ? 'configured' : 'not configured'}</p>
          {!mongoOk ? (
            <p className="admin-alert" style={{ marginTop: '0.5rem' }}>
              Writes require MONGO_URI or MONGODB_URI. Public site falls back to static content
              until portfolio_* collections are seeded.
            </p>
          ) : null}
        </div>
        <ul className="admin-project-list">
          <li>
            <CreateProjectDialog>
              <button type="button" className="btn btn-primary btn-block" disabled={!mongoOk}>
                <Plus size={16} aria-hidden="true" />
                Add New Project
              </button>
            </CreateProjectDialog>
          </li>
          {projects.map((project) => (
            <li key={project.id}>
              <Link className="admin-project-link" href={`/admin/${project.id}`}>
                {project.logo ? (
                  <Image
                    src={project.logo}
                    alt={project.title}
                    width={56}
                    height={56}
                    className="admin-project-thumb"
                  />
                ) : (
                  <div className="admin-project-thumb placeholder" aria-hidden="true" />
                )}
                <div>
                  <h2>{project.title}</h2>
                  <p>
                    {project.type}
                    {project.featured ? <span className="admin-badge">Featured</span> : null}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </aside>
      <div className="admin-main">{children}</div>
    </main>
  );
}
