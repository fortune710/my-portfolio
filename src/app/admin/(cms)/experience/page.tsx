import { getPortfolioContentFresh } from '@/lib/content/repository';
import { isMongoConfigured } from '@/lib/db/mongodb';

import { ExperienceManager } from './experience-manager';

export default async function AdminExperiencePage() {
  const content = await getPortfolioContentFresh();
  return (
    <ExperienceManager items={content.experience} canWrite={isMongoConfigured()} />
  );
}
