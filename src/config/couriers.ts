import type { BadgeVariant } from "@/components/ui/badge";
import type { Courier, OrderCourierInfo } from "@/types/courier";
import type { OrderDetail } from "@/types/order";
import type { OrderStatus } from "@/types/status";

export const COURIERS: { value: Courier; name: string; short: string; color: string }[] = [
  { value: "STEADFAST", name: "Steadfast", short: "SF", color: "#00a651" },
  { value: "PATHAO", name: "Pathao", short: "PT", color: "#e41f25" },
];

export const COURIER_NAMES: Record<Courier, string> = { PATHAO: "Pathao", STEADFAST: "Steadfast" };

/** Orders can go to a courier once confirmed, and before they ship */
export const COURIER_SENDABLE_STATUSES: OrderStatus[] = ["CONFIRMED", "PROCESSING", "PACKED"];

export const canBookCourier = (order: Pick<OrderDetail, "courier" | "status">) =>
  !order.courier && (order.status === "PENDING" || COURIER_SENDABLE_STATUSES.includes(order.status));

export const PATHAO_WEIGHT = { min: 0.5, max: 10, step: 0.5 };

export const COURIER_NOTE_MAX: Record<Courier, number> = { STEADFAST: 480, PATHAO: 300 };

export const COURIER_SETTINGS_PATH = "/admin/settings?tab=couriers";

export const PATHAO_DELIVERY_TYPES: { value: string; label: string }[] = [
  { value: "48", label: "Normal · 48 h" },
  { value: "12", label: "On demand · 12 h" },
];

export const PATHAO_ITEM_TYPES: { value: string; label: string }[] = [
  { value: "2", label: "Parcel" },
  { value: "1", label: "Document" },
];

export type CourierStep = { label: string; note: string; variant: BadgeVariant; statuses: string[] };

export const COURIER_STEPS: Record<Courier, CourierStep[]> = {
  STEADFAST: [
    { label: "In review", note: "Booked. Steadfast is checking the parcel.", variant: "warning", statuses: ["in review"] },
    { label: "Pending", note: "Approved. Waiting for the rider.", variant: "shipped", statuses: ["pending", "hold"] },
    {
      label: "Rider says delivered",
      note: "The rider marked it delivered. Steadfast hasn’t confirmed it yet — don’t settle COD on this.",
      variant: "processing",
      statuses: ["delivered approval pending", "partial delivered approval pending"],
    },
    {
      label: "Delivered",
      note: "Delivered and confirmed. COD is now owed to you.",
      variant: "success",
      statuses: ["delivered", "partial delivered"],
    },
  ],
  PATHAO: [
    {
      label: "Pending",
      note: "Order created. Pathao will pick it up from your store.",
      variant: "warning",
      statuses: ["pending", "created", "updated", "pickup requested", "assigned for pickup"],
    },
    { label: "Picked up", note: "With Pathao.", variant: "shipped", statuses: ["picked", "pickup", "picked up"] },
    {
      label: "In transit",
      note: "On the way to the customer.",
      variant: "processing",
      statuses: ["in transit", "at the sorting hub", "received at last mile hub", "assigned for delivery", "on hold"],
    },
    { label: "Delivered", note: "Delivered to the customer.", variant: "success", statuses: ["delivered", "partial delivery"] },
  ],
};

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
