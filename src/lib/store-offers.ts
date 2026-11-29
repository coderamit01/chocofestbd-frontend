import { COUPON_STYLES } from "@/config/store-offers";
import { discountPercent } from "@/lib/store-product";
import { formatTaka } from "@/lib/utils";
import type { StoreCoupon } from "@/types/store-offers";
import type { ProductSummary } from "@/types/store-product";
import type { PublicCoupon } from "@/types/store-settings";

const expiryFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", timeZone: "Asia/Dhaka" });

export const pickDeals = <T extends ProductSummary>(products: T[], limit: number) =>
  products
    .filter((product) => product.oldPrice)
    .sort((a, b) => discountPercent(b) - discountPercent(a))
    .slice(0, limit);

const couponHeadline = ({ discountType, discountValue }: PublicCoupon) => {
  const amount = Number(discountValue);
  if (discountType === "PERCENTAGE") return { value: `${amount}%`, title: `Extra ${amount}% off` };
  if (discountType === "FIXED") return { value: formatTaka(amount), title: `${formatTaka(amount)} off` };
  return { value: "FREE", title: "Free delivery" };
};

const couponTerms = (coupon: PublicCoupon) =>
  [
    coupon.scope !== "ALL" && "On selected items",
    coupon.minOrderAmount && `On orders over ${formatTaka(coupon.minOrderAmount)}`,
    coupon.discountType === "PERCENTAGE" && coupon.maxDiscountAmount && `max ${formatTaka(coupon.maxDiscountAmount)}`,
    coupon.expiresAt && `Ends ${expiryFormat.format(new Date(coupon.expiresAt))}`,
  ]
    .filter(Boolean)
    .join(" · ") || "On any order";

export const toStoreCoupon = (coupon: PublicCoupon): StoreCoupon => ({
  id: coupon.id,
  code: coupon.code,
  ...couponHeadline(coupon),
  unit: COUPON_STYLES[coupon.discountType].unit,
  color: COUPON_STYLES[coupon.discountType].color,
  description: couponTerms(coupon),
});
