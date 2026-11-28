import { redirect } from 'next/navigation';

/** Resume generator is not part of the v1 redesign. */
export default function ResumePage() {
  redirect('/');
}
