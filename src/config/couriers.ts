import type { BadgeVariant } from "@/components/ui/badge";
import type { Courier, OrderCourierInfo } from "@/types/courier";
import type { OrderStatus } from "@/types/status";

export const COURIERS: { value: Courier; name: string; short: string; color: string }[] = [
  { value: "PATHAO", name: "Pathao", short: "P", color: "#e8173b" },
  { value: "STEADFAST", name: "Steadfast", short: "SF", color: "#00a651" },
];

export const COURIER_NAMES: Record<Courier, string> = { PATHAO: "Pathao", STEADFAST: "Steadfast" };

/** Orders can go to a courier once confirmed, and before they ship */
export const COURIER_SENDABLE_STATUSES: OrderStatus[] = ["CONFIRMED", "PROCESSING", "PACKED"];

export const PATHAO_WEIGHT = { min: 0.5, max: 10, step: 0.5 };

/**
 * Public tracking pages. Pathao needs the recipient's phone; Steadfast uses the tracking code.
 * These links follow the couriers' public tracking pages and may change on their side.
 */
export const courierTrackingUrl = (info: OrderCourierInfo, phone: string) => {
  if (info.courier === "PATHAO" && info.courierConsignmentId) {
    return `https://merchant.pathao.com/tracking?consignment_id=${encodeURIComponent(info.courierConsignmentId)}&phone=${encodeURIComponent(phone)}`;
  }
  if (info.courier === "STEADFAST" && info.courierTrackingCode) {
    return `https://steadfast.com.bd/t/${encodeURIComponent(info.courierTrackingCode)}`;
  }
  return null;
};

/** Badge colour for a courier status label like "In transit" or "Delivered" */
export const courierStatusVariant = (status: string | null): BadgeVariant => {
  const text = (status ?? "").toLowerCase();
  if (/delivered/.test(text) && !/partial|approval/.test(text)) return "success";
  if (/return|cancel|fail/.test(text)) return "danger";
  if (/hold|partial|approval|unknown/.test(text)) return "warning";
  if (/transit|picked|hub|assigned|pending/.test(text)) return "info";
  return "neutral";
};

/** The parcel a customer sees on their orders and the Track Order page */
export const toCustomerParcel = (info: OrderCourierInfo, phone: string) =>
  info.courier
    ? {
        courierName: COURIER_NAMES[info.courier],
        status: info.courierStatus,
        consignmentId: info.courierConsignmentId,
        trackingUrl: courierTrackingUrl(info, phone),
      }
    : null;
