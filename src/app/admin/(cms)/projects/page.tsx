import { Plus } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import { getProjects } from '@/lib/content/repository';
import { isMongoConfigured } from '@/lib/db/mongodb';

import CreateProjectDialog from './create-project';

export default async function AdminProjectsPage() {
  const projects = await getProjects().catch(() => []);
  const mongoOk = isMongoConfigured();

  return (
    <div className="admin-form admin-form-wide">
      <div className="admin-row-actions" style={{ justifyContent: 'space-between' }}>
        <div>
          <h1 className="admin-title">Projects</h1>
          <p className="admin-muted">Create and edit portfolio project cards.</p>
        </div>
        <CreateProjectDialog>
          <button type="button" className="btn btn-primary" disabled={!mongoOk}>
            <Plus size={16} aria-hidden="true" />
            Add New Project
          </button>
        </CreateProjectDialog>
      </div>

      <ul className="admin-project-list">
        {projects.map((project) => (
          <li key={project.id}>
            <Link className="admin-project-link" href={`/admin/projects/${project.id}`}>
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
                  {project.in_development ? (
                    <span className="admin-badge">In development</span>
                  ) : null}
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      {projects.length === 0 ? (
        <p className="admin-muted">
          {mongoOk
            ? 'No projects in MongoDB yet. Add one, or run the seed script.'
            : 'Configure MongoDB to manage projects.'}
        </p>
      ) : null}
    </div>
  );
}
