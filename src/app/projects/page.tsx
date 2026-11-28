import { redirect } from 'next/navigation';

/** Old projects listing retired; work ships on the homepage. */
export default function ProjectsPage() {
  redirect('/');
}
