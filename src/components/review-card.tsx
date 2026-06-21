import type { Review } from "@/types/college";
import { Rating } from "@/components/rating";

export function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="rounded-lg border border-ink-100 p-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-ink-800">{review.author}</p>
          <p className="text-xs text-ink-400">
            {review.course} · {review.year}
          </p>
        </div>
        <Rating value={review.rating} size="sm" />
      </div>
      <p className="mt-2 text-sm text-ink-600">{review.text}</p>
    </div>
  );
}
