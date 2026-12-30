import { notFound } from 'next/navigation';

import { getProjectById } from '@/lib/content/repository';

import { EditPageForm } from './edit-form';

export default async function EditProjectPage({
  params,
}: {
  params: { id: string };
}) {
  const project = await getProjectById(params.id);
  if (!project) notFound();
  return <EditPageForm project={project} />;
}
