import Portfolio from '@/components/portfolio/Portfolio';
import { getPortfolioContent } from '@/lib/content/repository';
import { getWritingPosts } from '@/utils/hashnode';

/** ISR: refresh writing + portfolio content without a full redeploy. */
export const revalidate = 3600;

export default async function Home() {
  const [writing, content] = await Promise.all([
    getWritingPosts(12),
    getPortfolioContent(),
  ]);
  return <Portfolio writing={writing} content={content} />;
}
