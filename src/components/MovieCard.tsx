import { Link } from 'react-router-dom';
import type { Movie } from '../types';

interface Props {
  movie: Movie;
}

export default function MovieCard({ movie }: Props) {
  return (
    <Link
      to={`/movies/${movie.id}`}
      className="block bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden"
    >
      {movie.posterImagePath ? (
        <img
          src={movie.posterImagePath}
          alt={movie.title}
          className="w-full h-72 object-cover"
        />
      ) : (
        <div className="w-full h-72 bg-gray-200 flex items-center justify-center text-gray-400 text-sm">
          No Poster
        </div>
      )}
      <div className="p-4">
        <h2 className="text-lg font-semibold text-gray-800 truncate">{movie.title}</h2>
        {movie.averageRating !== null ? (
          <p className="mt-1 text-yellow-500 font-medium">
            &#9733; {movie.averageRating} <span className="text-gray-400 font-normal text-sm">/ 5</span>
          </p>
        ) : (
          <p className="mt-1 text-gray-400 text-sm">No reviews yet</p>
        )}
      </div>
    </Link>
  );
}
