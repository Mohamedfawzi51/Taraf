import type { ProductReview } from "@frontend/types";
import { SectionTitle } from "@frontend/components/ui/SectionTitle";
import { StarRating } from "@frontend/components/ui/StarRating";
import { MaterialIcon } from "@frontend/components/ui/MaterialIcon";

type ProductReviewsProps = {
  reviews: ProductReview[];
  averageRating: number;
};

export function ProductReviews({ reviews, averageRating }: ProductReviewsProps) {
  if (reviews.length === 0) return null;

  return (
    <section className="mt-section-gap">
      <div className="flex flex-col gap-8">
        <div className="flex items-end justify-between">
          <SectionTitle title="آراء العملاء" />
          <div className="flex items-center gap-2">
            <StarRating rating={averageRating} />
            <span className="font-label text-on-surface">
              {averageRating.toLocaleString("ar-SA")} / ٥
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {reviews.map((review) => (
            <article
              key={review.id}
              className="glass-surface space-y-4 rounded-lg p-8"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-surface-container-high">
                    <MaterialIcon name="person" className="text-primary" />
                  </div>
                  <div>
                    <h4 className="text-body-lg font-semibold text-on-surface">
                      {review.author}
                    </h4>
                    <p className="text-body-sm text-on-surface-variant">
                      {review.date}
                    </p>
                  </div>
                </div>
                <StarRating rating={review.rating} size="sm" />
              </div>
              <p className="text-body-lg italic text-on-surface-variant">
                &ldquo;{review.content}&rdquo;
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
