import type { ImagePriority } from '../../../entities/product';

/** Images in the first desktop row are above the fold; only the very first is the LCP candidate. */
export const ABOVE_THE_FOLD = 3;

export const imagePriorityAt = (index: number): ImagePriority => {
  if (index === 0) return 'high';
  return index < ABOVE_THE_FOLD ? 'auto' : 'lazy';
};
