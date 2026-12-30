import { revalidatePath, revalidateTag } from 'next/cache';

import { PORTFOLIO_CACHE_TAG } from './repository';

/** Bust ISR / tag cache after admin writes. */
export function revalidatePortfolio(): void {
  revalidateTag(PORTFOLIO_CACHE_TAG);
  revalidatePath('/');
  revalidatePath('/admin');
  revalidatePath('/admin', 'layout');
}
