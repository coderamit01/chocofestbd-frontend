import type { OrderStatus } from "@/types/status";
import type { TrackStageStep } from "@/types/store-order";

export const TRACK_STAGES: TrackStageStep[] = [
  { title: "Placed", icon: "check", statuses: ["PENDING"] },
  { title: "Confirmed", icon: "phone", statuses: ["CONFIRMED"] },
  { title: "Packed", icon: "box", statuses: ["PROCESSING", "PACKED"] },
  { title: "On the way", icon: "truck", statuses: ["SHIPPED"] },
  { title: "Delivered", icon: "home", statuses: ["DELIVERED"] },
];

export const TRACK_HEADLINES: Record<OrderStatus, string> = {
  PENDING: "Order received 🎉",
  CONFIRMED: "Order confirmed",
  PROCESSING: "Being prepared",
  PACKED: "Packed and ready",
  SHIPPED: "Out for delivery 🛵",
  DELIVERED: "Delivered 🍫",
  RETURNED: "Order returned",
  CANCELLED: "Order cancelled",
};

export const TRACK_UPDATE_TITLES: Record<OrderStatus, string> = {
  PENDING: "Order placed",
  CONFIRMED: "Order confirmed",
  PROCESSING: "Order being prepared",
  PACKED: "Order packed",
  SHIPPED: "Handed to rider",
  DELIVERED: "Order delivered",
  RETURNED: "Order returned",
  CANCELLED: "Order cancelled",
};

export const TRACK_NOT_FOUND = "We couldn’t find that order. Check the number in your SMS.";

export const TRACK_INVALID = "Enter your order number and the 11-digit mobile number you ordered with.";
