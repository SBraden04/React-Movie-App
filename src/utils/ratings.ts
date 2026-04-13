import type { Review } from '../types';

/**
 * Returns the average rating from published reviews rounded to 1 decimal place,
 * or null if there are no published reviews.
 */
export function getAverageRating(reviews: Review[]): number | null {
  const published = reviews.filter((r) => r.isPublished);
  if (published.length === 0) return null;
  const sum = published.reduce((acc, r) => acc + r.rating, 0);
  return Math.round((sum / published.length) * 10) / 10;
}
