import type { Review } from '../types';

interface Props {
  review: Review;
}

export default function ReviewCard({ review }: Props) {
  const date = new Date(review.createdAt).toLocaleDateString('en-CA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="bg-white rounded-2xl shadow p-5 flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span className="font-semibold text-gray-800">{review.userName}</span>
        <span className="text-yellow-500 font-medium">&#9733; {review.rating} / 5</span>
      </div>
      <p className="text-gray-600 text-sm">{review.reviewText}</p>
      <span className="text-gray-400 text-xs">{date}</span>
    </div>
  );
}
