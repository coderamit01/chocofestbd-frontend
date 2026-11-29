import type { StatusPillTone } from "@/components/store/account/status-pill";
import type { AccountTab, AddressValues } from "@/types/store-account";
import type { OrderStatus } from "@/types/status";
import type { OrderFilter, OrderStatusMeta, OrderTone } from "@/types/store-order";

export const ACCOUNT_TABS: AccountTab[] = [
  { label: "My orders", href: "/account", icon: "orders", badge: "orders" },
  { label: "Wishlist", href: "/wishlist", icon: "heart", badge: "wishlist" },
  { label: "Addresses", href: "/account/addresses", icon: "deliveries" },
  { label: "Profile", href: "/account/profile", icon: "user" },
];

export const ACTIVE_ORDER_STATUSES: OrderStatus[] = ["PENDING", "CONFIRMED", "PROCESSING", "PACKED", "SHIPPED"];

export const ORDER_STATUS_META: Record<OrderStatus, OrderStatusMeta> = {
  PENDING: { label: "Placed", tone: "live" },
  CONFIRMED: { label: "Confirmed", tone: "live" },
  PROCESSING: { label: "Processing", tone: "live" },
  PACKED: { label: "Packed", tone: "live" },
  SHIPPED: { label: "Out for delivery", tone: "live" },
  DELIVERED: { label: "Delivered", tone: "ok" },
  RETURNED: { label: "Returned", tone: "no" },
  CANCELLED: { label: "Cancelled", tone: "no" },
};

export const ORDER_PILL_TONES: Record<OrderTone, StatusPillTone> = {
  live: "on",
  ok: "ok",
  no: "no",
};

export const ORDER_FILTERS: OrderFilter[] = [
  { label: "All" },
  { label: "Active", statuses: ACTIVE_ORDER_STATUSES },
  { label: "Delivered", statuses: ["DELIVERED"] },
  { label: "Cancelled", statuses: ["CANCELLED", "RETURNED"] },
];

export const MY_ORDERS_PAGE_LIMIT = 100;

export const ADDRESS_ICONS: Record<string, string> = {
  home: "🏠",
  office: "💼",
  work: "💼",
};

export const DEFAULT_ADDRESS_ICON = "📍";

export const EMPTY_ADDRESS_VALUES: AddressValues = {
  label: "",
  recipientName: "",
  recipientPhone: "",
  address: "",
  district: "",
  area: "",
  deliveryZoneId: "",
};

export const BD_PHONE_PATTERN = /^01[3-9]\d{8}$/;
