import { Stars } from "@/components/ui/rating";
import type { Review } from "@/types";

export function ReviewCard({ review }: { review: Review }) {
  return (
    <figure className="flex h-full flex-col gap-3 border-s-2 border-accent ps-4">
      <Stars value={review.rating} />
      <blockquote className="text-sm">{review.text}</blockquote>
      <figcaption className="mt-auto flex flex-wrap items-center gap-2 text-xs text-muted">
        <span className="font-bold text-ink">{review.author}</span>
        <span>{review.date}</span>
        {review.isSample && (
          <span className="rounded-sm border border-dashed border-muted/50 px-1.5">
            نظر نمونه
          </span>
        )}
      </figcaption>
    </figure>
  );
}
