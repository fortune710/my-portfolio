'use server';

import { requireAdminSession } from '@/lib/auth/require-admin';
import { revalidatePortfolio } from '@/lib/content/revalidate';
import { slugify, updateProject } from '@/lib/content/repository';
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

export default async function editProject(formData: FormData, projectId: string) {
  await requireAdminSession();
  if (!isMongoConfigured()) {
    throw new Error('MongoDB is not configured');
  }

  const title = formData.get('title')?.toString()?.trim();
  const description = formData.get('description')?.toString();
  const github = formData.get('github')?.toString();
  const link = formData.get('link')?.toString();
  const skillsRaw = formData.get('skills')?.toString();
  const type = formData.get('type')?.toString();
  const year = formData.get('year')?.toString();
  const number = formData.get('number')?.toString();
  const meta = formData.get('meta')?.toString();
  const imageAlt = formData.get('imageAlt')?.toString();
  const case_study = formData.get('case_study')?.toString();
  const featured = Boolean(formData.get('featured')?.toString());
  const in_development = Boolean(formData.get('in_development')?.toString());
  const tilt = Number(formData.get('tilt')?.toString() || '0');
  const sortOrder = Number(formData.get('sortOrder')?.toString() || '0');
  const videoUrlField = formData.get('videoUrl')?.toString();
  const imageUrlField = formData.get('imageUrl')?.toString();
  const logoUrlField = formData.get('logoUrl')?.toString();

  const [imageUpload, logoUpload] = await Promise.all([
    uploadIfPresent(formData.get('image'), 'project-images'),
    uploadIfPresent(formData.get('logo'), 'logo-images'),
  ]);

  const patch: Partial<ProjectItem> = {
    featured,
    in_development,
    tilt: Number.isFinite(tilt) ? tilt : 0,
    sortOrder: Number.isFinite(sortOrder) ? sortOrder : 0,
  };

  if (title !== undefined) patch.title = title;
  if (description !== undefined) patch.description = description;
  if (github !== undefined) patch.github = github;
  if (link !== undefined) patch.link = link;
  if (skillsRaw !== undefined) {
    patch.skills = skillsRaw
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
  }
  if (type !== undefined) patch.type = type;
  if (year !== undefined) patch.year = year;
  if (number !== undefined) patch.number = number;
  if (meta !== undefined) patch.meta = meta;
  if (imageAlt !== undefined) patch.imageAlt = imageAlt;
  if (case_study !== undefined) patch.case_study = case_study;
  if (videoUrlField !== undefined) patch.videoUrl = videoUrlField || undefined;
  if (imageUpload) patch.image = imageUpload;
  else if (imageUrlField) patch.image = imageUrlField;
  if (logoUpload) patch.logo = logoUpload;
  else if (logoUrlField) patch.logo = logoUrlField;

  await updateProject(projectId, patch);
  revalidatePortfolio();
}
