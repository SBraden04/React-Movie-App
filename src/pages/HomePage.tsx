import { useEffect, useState } from 'react';
import { fetchAllMovies } from '../api/movies';
import type { Movie } from '../types';
import MovieCard from '../components/MovieCard';

export default function HomePage() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchAllMovies()
      .then(setMovies)
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <p className="text-center mt-16 text-gray-500">Loading movies...</p>;
  }

  if (error) {
    return <p className="text-center mt-16 text-red-500">Error: {error}</p>;
  }

  return (
    <main className="px-6 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">All Movies</h1>
      {movies.length === 0 ? (
        <p className="text-gray-500">No movies found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </main>
  );
}
