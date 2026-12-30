import { getPortfolioContentFresh } from '@/lib/content/repository';
import { isMongoConfigured } from '@/lib/db/mongodb';

import { ArtistsForm } from './artists-form';

export default async function AdminArtistsPage() {
  const content = await getPortfolioContentFresh();
  return (
    <ArtistsForm artists={content.site.artists} canWrite={isMongoConfigured()} />
  );
}
