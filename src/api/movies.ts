import type { Movie } from '../types';

const BASE_URL = '';

export async function fetchAllMovies(): Promise<Movie[]> {
  const res = await fetch(`${BASE_URL}/api/movies`);
  if (!res.ok) throw new Error('Failed to fetch movies');
  return res.json();
}

export async function fetchMovieWithReviews(id: number): Promise<Movie> {
  const res = await fetch(`${BASE_URL}/api/movies/${id}/reviews`);
  if (!res.ok) throw new Error(`Failed to fetch movie ${id}`);
  return res.json();
}
