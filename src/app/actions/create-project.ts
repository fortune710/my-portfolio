'use server';

import { requireAdminSession } from '@/lib/auth/require-admin';
import { revalidatePortfolio } from '@/lib/content/revalidate';
import {
  createProject as persistProject,
  slugify,
} from '@/lib/content/repository';
import type { ProjectItem } from '@/lib/content/types';
import { isMongoConfigured } from '@/lib/db/mongodb';
import { getObjectStorage, isR2Configured } from '@/lib/storage/r2';

async function uploadIfPresent(
  file: FormDataEntryValue | null,
  folder: string,
): Promise<string | undefined> {
  if (!(file instanceof File) || file.size === 0) return undefined;
  if (!isR2Configured()) {
    throw new Error('R2 storage is required to upload media');
  }
  const storage = getObjectStorage();
  const ext = file.name.includes('.') ? file.name.split('.').pop() : 'bin';
  const key = `media/${folder}/${slugify(file.name)}-${Date.now().toString(36)}.${ext}`;
  const result = await storage.uploadObject(
    key,
    Buffer.from(await file.arrayBuffer()),
    file.type || 'application/octet-stream',
  );
  return result.url;
}

export default async function createProject(formData: FormData) {
  await requireAdminSession();
  if (!isMongoConfigured()) {
    throw new Error('MongoDB is not configured');
  }

  const title = formData.get('title')?.toString()?.trim() || '';
  if (!title) throw new Error('Title is required');

  const description = formData.get('description')?.toString() || '';
  const github = formData.get('github')?.toString() || '';
  const link = formData.get('link')?.toString() || '';
  const skills =
    formData
      .get('skills')
      ?.toString()
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean) || [];
  const type = formData.get('type')?.toString() || 'Web App';
  const year = formData.get('year')?.toString() || '';
  const number = formData.get('number')?.toString() || '';
  const meta = formData.get('meta')?.toString() || `${type}${year ? ` · ${year}` : ''}`;
  const imageAlt = formData.get('imageAlt')?.toString() || title;
  const case_study = formData.get('case_study')?.toString() || '';
  const featured = Boolean(formData.get('featured')?.toString());
  const in_development = Boolean(formData.get('in_development')?.toString());
  // Display tilt is derived from list index on the public site.
  const tilt = 0;
  const sortOrder = Number(formData.get('sortOrder')?.toString() || '0') || 0;
  const videoUrlField = formData.get('videoUrl')?.toString() || '';
  const imageUrlField = formData.get('imageUrl')?.toString() || '';
  const logoUrlField = formData.get('logoUrl')?.toString() || '';

  const [imageUpload, logoUpload] = await Promise.all([
    uploadIfPresent(formData.get('image'), 'project-images'),
    uploadIfPresent(formData.get('logo'), 'logo-images'),
  ]);

  const id = slugify(title);
  const project: ProjectItem = {
    id,
    slug: id,
    title,
    description,
    github: github || undefined,
    link,
    image: imageUpload || imageUrlField,
    imageAlt,
    logo: logoUpload || logoUrlField,
    number,
    meta,
    type,
    year,
    tilt,
    featured,
    in_development,
    case_study: case_study || undefined,
    skills,
    videoUrl: videoUrlField || undefined,
    sortOrder,
  };

  await persistProject(project);
  revalidatePortfolio();
}
