import type { OrderSourceKey } from "@/config/new-order";
import type { CheckoutPaymentMethod, OrderProductOption } from "@/types/order";

export type PaymentWay = "request" | "paid";

export type NewOrderForm = {
  source: OrderSourceKey | "";
  sourceOther: string;
  name: string;
  phone: string;
  address: string;
  district: string;
  area: string;
  zoneId: string;
  lines: { productId: string; quantity: number }[];
  customerNote: string;
  staffNote: string;
  method: CheckoutPaymentMethod;
  way: PaymentWay;
  sender: string;
  transactionId: string;
  paid: string;
  coupon: string;
  discount: string;
};

export type NewOrderField = "source" | "name" | "phone" | "address" | "location" | "zone" | "items" | "sender" | "transactionId" | "paid" | "coupon";

export type NewOrderErrors = Partial<Record<NewOrderField, boolean>>;

export type NewOrderLine = { product: OrderProductOption; quantity: number };

export type NewOrderTotals = {
  units: number;
  subtotal: number;
  discount: number;
  delivery: number;
  total: number;
  paid: number;
  due: number;
};

export type CreatedOrder = { id: string; orderNumber: string; summary: string; amount: string; payment: string };
