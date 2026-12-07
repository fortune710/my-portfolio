import Portfolio from '@/components/portfolio/Portfolio';
import { getWritingPosts } from '@/utils/hashnode';

/** Refresh Hashnode writing periodically without a full redeploy. */
export const revalidate = 3600;

export default async function Home() {
  const writing = await getWritingPosts(12);
  return <Portfolio writing={writing} />;
}
