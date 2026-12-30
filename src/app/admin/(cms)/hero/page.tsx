import { getPortfolioContentFresh } from '@/lib/content/repository';
import { isMongoConfigured } from '@/lib/db/mongodb';

import { HeroForm } from './hero-form';

export default async function AdminHeroPage() {
  const content = await getPortfolioContentFresh();
  return (
    <HeroForm
      telemetryNow={content.site.telemetryNow}
      hero={content.site.hero}
      canWrite={isMongoConfigured()}
    />
  );
}
