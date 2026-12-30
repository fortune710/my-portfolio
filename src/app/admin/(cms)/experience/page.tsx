import { getExperiences } from '@/lib/content/repository';
import { isMongoConfigured } from '@/lib/db/mongodb';

import { ExperienceManager } from './experience-manager';

export default async function AdminExperiencePage() {
  const items = await getExperiences();
  return <ExperienceManager items={items} canWrite={isMongoConfigured()} />;
}
