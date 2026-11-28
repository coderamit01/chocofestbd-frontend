import Image from "next/image";
import { Icon } from "@/components/shared/icon";
import { reviewAvatarColor, reviewStars } from "@/lib/store-product-detail";
import { formatDate, getInitials } from "@/lib/utils";
import type { StoreReview } from "@/types/store-catalog";

export function ReviewCard({ review }: { review: StoreReview }) {
  const { author } = review;

  return (
    <article className="flex flex-col gap-2 rounded-[18px] border border-[#f0ebe6] p-[18px]">
      <div className="flex items-center gap-2.5">
        <span
          className="relative flex size-10 flex-none items-center justify-center overflow-hidden rounded-full font-heading text-[13px] leading-none font-semibold text-white"
          style={{ background: reviewAvatarColor(author.name) }}
        >
          {author.image ? (
            <Image src={author.image} alt="" fill unoptimized sizes="40px" className="object-cover" />
          ) : (
            getInitials(author.name)
          )}
        </span>
        <span className="flex flex-1 flex-col gap-0.5">
          <b className="text-sm text-ink">{author.name}</b>
          <small className="text-xs text-[#8a7f79]">{formatDate(review.createdAt)}</small>
        </span>
        <span className="text-[#f5a524]" aria-label={`${review.rating} out of 5 stars`}>
          {reviewStars(review.rating)}
        </span>
      </div>
      {review.verified && (
        <span className="inline-flex items-center gap-1 text-xs text-[#1f8a4c]">
          <Icon name="check" size={13} strokeWidth={1.8} />
          Verified purchase
        </span>
      )}
      {review.comment && <p className="m-0 text-sm leading-[1.6] text-[#3f3531]">{review.comment}</p>}
      {review.image && (
        <span className="relative block size-20 overflow-hidden rounded-[12px] border border-[#f0ebe6]">
          <Image src={review.image} alt={`Photo from ${author.name}`} fill sizes="80px" className="object-cover" />
        </span>
      )}
    </article>
  );
}
