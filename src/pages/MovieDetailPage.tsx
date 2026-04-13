import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchMovieWithReviews } from '../api/movies';
import type { Movie } from '../types';
import ReviewCard from '../components/ReviewCard';
import { getAverageRating } from '../utils/ratings';

export default function MovieDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    fetchMovieWithReviews(Number(id))
      .then(setMovie)
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <p className="text-center mt-16 text-gray-500">Loading movie...</p>;
  }

  if (error || !movie) {
    return <p className="text-center mt-16 text-red-500">Error: {error ?? 'Movie not found'}</p>;
  }

  const publishedReviews = movie.reviews.filter((r) => r.isPublished);
  const avgRating = getAverageRating(movie.reviews);

  return (
    <main className="px-6 py-8 max-w-4xl mx-auto">
      <Link to="/" className="text-blue-600 hover:underline text-sm mb-6 inline-block">
        ← Back to all movies
      </Link>

      <div className="flex flex-col md:flex-row gap-8 mb-10">
        {movie.posterImagePath ? (
          <img
            src={movie.posterImagePath}
            alt={movie.title}
            className="w-full md:w-64 h-96 object-cover rounded-2xl shadow"
          />
        ) : (
          <div className="w-full md:w-64 h-96 bg-gray-200 rounded-2xl flex items-center justify-center text-gray-400">
            No Poster
          </div>
        )}

        <div className="flex flex-col gap-3">
          <h1 className="text-3xl font-bold text-gray-900">{movie.title}</h1>
          <p className="text-yellow-500 font-medium text-lg">
            {avgRating !== null
              ? <>&#9733; {avgRating} <span className="text-gray-400 font-normal text-base">/ 5 avg critic score</span></>
              : <span className="text-gray-400 font-normal text-base">No reviews yet</span>
            }
          </p>
          <p className="text-gray-500 text-sm">
            <span className="font-medium text-gray-700">Genres:</span> {movie.genres}
          </p>
          <p className="text-gray-500 text-sm">
            <span className="font-medium text-gray-700">Runtime:</span> {movie.runtime} min
          </p>
          <p className="text-gray-500 text-sm">
            <span className="font-medium text-gray-700">Release Date:</span> {movie.releaseDate}
          </p>
          <p className="text-gray-700 mt-2">{movie.synopsis}</p>
        </div>
      </div>

      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">
          Critic Reviews ({publishedReviews.length})
        </h2>
        {publishedReviews.length === 0 ? (
          <p className="text-gray-500">No published reviews yet.</p>
        ) : (
          <div className="flex flex-col gap-4">
            {publishedReviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
