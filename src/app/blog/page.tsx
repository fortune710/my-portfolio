import { redirect } from 'next/navigation';

/** Old blog UI retired; writing lives on the homepage + Hashnode. */
export default function BlogPage() {
  redirect('/');
}
