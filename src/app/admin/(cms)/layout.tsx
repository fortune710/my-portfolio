import { Plus } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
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
    <main className="grid grid-cols-1 md:grid-cols-[minmax(280px,1fr)_2fr] bg-white min-h-screen">
      <div className="border-r border-zinc-100">
        <div className="flex items-center justify-between px-3 pt-5">
          <p className="text-sm font-medium text-zinc-700">Portfolio CMS</p>
          <form action="/api/admin/logout" method="post">
            <Button type="submit" variant="outline" size="sm">
              Log out
            </Button>
          </form>
        </div>
        <div className="px-3 pt-2 space-y-1 text-xs text-zinc-500">
          <p>MongoDB: {mongoOk ? 'configured' : 'missing MONGO_URI / MONGODB_URI'}</p>
          <p>R2: {r2Ok ? 'configured' : 'not configured'}</p>
          {!mongoOk ? (
            <p className="text-amber-700">
              Writes require MONGO_URI or MONGODB_URI. Public site falls back to static content until
              portfolio_* collections are seeded.
            </p>
          ) : null}
        </div>
        <ul className="pt-4 px-3 space-y-2 pb-8">
          <li>
            <CreateProjectDialog>
              <Button className="w-full" disabled={!mongoOk}>
                <Plus />
                Add New Project
              </Button>
            </CreateProjectDialog>
          </li>
          {projects.map((project) => (
            <li key={project.id}>
              <Link
                className="flex gap-3 items-center hover:brightness-95 rounded-md p-1"
                href={`/admin/${project.id}`}
              >
                {project.logo ? (
                  <Image
                    src={project.logo}
                    alt={project.title}
                    width={56}
                    height={56}
                    className="rounded-lg object-cover w-14 h-14"
                  />
                ) : (
                  <div className="w-14 h-14 rounded-lg bg-zinc-100" />
                )}
                <div>
                  <h2 className="font-bold text-lg leading-tight">{project.title}</h2>
                  <p className="text-sm text-zinc-600">
                    {project.type}
                    {project.featured ? (
                      <span className="border border-zinc-800 ml-2 text-xs rounded-2xl px-2 py-0.5 text-zinc-800">
                        Featured
                      </span>
                    ) : null}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="p-4">{children}</div>
    </main>
  );
}
