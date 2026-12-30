import { getPortfolioContentFresh } from '@/lib/content/repository';
import { isMongoConfigured } from '@/lib/db/mongodb';

import { ContactForm } from './contact-form';

export default async function AdminContactPage() {
  const content = await getPortfolioContentFresh();
  return <ContactForm contact={content.site.contact} canWrite={isMongoConfigured()} />;
}
