import type { ResumeData } from '@/lib/types';

/** Resume CMS was retired with Firebase; route redirects home. */
export async function getResumeData(): Promise<ResumeData> {
  return {
    education: [],
    experience: [],
    projects: [],
    skills: [],
  };
}
