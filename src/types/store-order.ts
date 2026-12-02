import type { IconName } from "@/components/shared/icon";
import type { OrderCourierInfo } from "@/types/courier";
import type { PaymentMethod } from "@/types/order";
import type { OrderStatus, PaymentStatus } from "@/types/status";

export type OrderTone = "live" | "ok" | "no";

export type OrderStatusMeta = {
  label: string;
  tone: OrderTone;
};

export type OrderFilter = {
  label: string;
  statuses?: OrderStatus[];
};

export type ServerOrderItem = {
  productName: string;
  productImage: string | null;
  quantity: number;
};

export type ServerCustomerOrder = OrderCourierInfo & {
  recipientPhone: string;
  id: string;
  orderNumber: string;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  total: string;
  createdAt: string;
  items: ServerOrderItem[];
};

export type ServerCustomerOrderDetail = {
  id: string;
  orderNumber: string;
  items: (ServerOrderItem & { productId: string | null; unitPrice: string })[];
};

export type CustomerOrderItem = {
  name: string;
  image: string;
  quantity: number;
};

/** The courier parcel a customer can follow */
export type CustomerParcel = {
  courierName: string;
  status: string | null;
  consignmentId: string | null;
  trackingUrl: string | null;
};

export type CustomerOrder = {
  parcel: CustomerParcel | null;
  id: string;
  number: string;
  date: string;
  status: OrderStatus;
  total: number;
  payment: string;
  items: CustomerOrderItem[];
};

export type TrackStepState = "done" | "now" | "next";

export type TrackStageStep = {
  title: string;
  icon: IconName;
  statuses: OrderStatus[];
};

export type TrackStage = {
  title: string;
  time: string;
  icon: IconName;
  state: TrackStepState;
};

export type TrackUpdate = {
  key: string;
  title: string;
  detail: string;
  state: TrackStepState;
};

export type TrackQuery = {
  orderNumber: string;
  phone: string;
};

export type ServerTrackedOrder = OrderCourierInfo & {
  orderNumber: string;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  deliveryZoneName: string;
  total: string;
  createdAt: string;
  items: (ServerOrderItem & { lineTotal: string })[];
  statusHistory: { status: OrderStatus; note: string | null; createdAt: string }[];
};

export type TrackedOrder = {
  parcel: CustomerParcel | null;
  number: string;
  placed: string;
  headline: string;
  status: OrderStatus;
  stages: TrackStage[];
  updates: TrackUpdate[];
  items: CustomerOrderItem[];
  itemsSummary: string;
};
