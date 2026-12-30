'use server';

import type { ExperienceCardProps } from '@/components/resume-generator/experience-card';

/** Resume CMS was retired with Firebase; kept as no-ops for unused UI. */
export async function addExperience(_experience: Omit<ExperienceCardProps, 'id'>) {
  return { success: false, error: 'Resume CMS is disabled' };
}

export async function addProject(_project: Omit<ExperienceCardProps, 'id'>) {
  return { success: false, error: 'Resume CMS is disabled' };
}

export async function addSkill(_skill: string) {
  return { success: false, error: 'Resume CMS is disabled' };
}
