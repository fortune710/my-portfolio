import { getPortfolioContentFresh } from '@/lib/content/repository';
import { isMongoConfigured } from '@/lib/db/mongodb';

import { NowForm } from './now-form';

export default async function AdminNowPage() {
  const content = await getPortfolioContentFresh();
  return <NowForm now={content.site.now} canWrite={isMongoConfigured()} />;
}
