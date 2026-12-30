import { getPortfolioContentFresh } from '@/lib/content/repository';
import { isMongoConfigured } from '@/lib/db/mongodb';

import { AboutForm } from './about-form';

export default async function AdminAboutPage() {
  const content = await getPortfolioContentFresh();
  return <AboutForm about={content.site.about} canWrite={isMongoConfigured()} />;
}
