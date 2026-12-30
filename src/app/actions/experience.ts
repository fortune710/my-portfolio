'use server';

import { requireAdminSession } from '@/lib/auth/require-admin';
import { revalidatePortfolio } from '@/lib/content/revalidate';
import {
  deleteExperience,
  slugify,
  upsertExperienceItem,
} from '@/lib/content/repository';
import type { ExperienceItem } from '@/lib/content/types';
import { isMongoConfigured } from '@/lib/db/mongodb';

function requireMongo() {
  if (!isMongoConfigured()) {
    throw new Error('MongoDB is not configured');
  }
}

function str(formData: FormData, key: string): string {
  return formData.get(key)?.toString()?.trim() || '';
}

function itemFromForm(formData: FormData, existingId?: string): ExperienceItem {
  const company = str(formData, 'company');
  const role = str(formData, 'role');
  if (!company) throw new Error('Company is required');
  if (!role) throw new Error('Role is required');

  // Unique id per create so two stints at the same company/role do not collide.
  const id =
    existingId ||
    `${slugify(`${company}-${role}`) || 'experience'}-${Date.now().toString(36)}`;
  const sortRaw = Number(str(formData, 'sortOrder'));
  return {
    id,
    when: str(formData, 'when'),
    role,
    company,
    companyUrl: str(formData, 'companyUrl'),
    description: str(formData, 'description'),
    sortOrder: Number.isFinite(sortRaw) ? sortRaw : 0,
  };
}

export async function createExperience(formData: FormData) {
  await requireAdminSession();
  requireMongo();
  await upsertExperienceItem(itemFromForm(formData));
  revalidatePortfolio();
}

export async function updateExperience(formData: FormData, id: string) {
  await requireAdminSession();
  requireMongo();
  if (!id) throw new Error('Experience id is required');
  await upsertExperienceItem(itemFromForm(formData, id));
  revalidatePortfolio();
}

export async function removeExperience(id: string) {
  await requireAdminSession();
  requireMongo();
  if (!id) throw new Error('Experience id is required');
  await deleteExperience(id);
  revalidatePortfolio();
}
