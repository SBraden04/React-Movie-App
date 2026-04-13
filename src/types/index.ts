export interface Review {
  id: number;
  movieId: number;
  userId: string;
  userName: string; 
  rating: number;
  reviewText: string;
  isPublished: boolean;
  createdAt: string;
}

export interface Movie {
  id: number;
  posterImagePath: string | null;
  title: string;
  synopsis: string;
  genres: string;
  rating: number;
  averageRating: number | null;
  runtime: number;
  releaseDate: string;
  reviews: Review[];
}
