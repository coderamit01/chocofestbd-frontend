import type { CHECKOUT_PAYMENT_METHODS } from "@/config/store-checkout";

export type DeliveryZone = {
  id: string;
  name: string;
  charge: number;
  estimatedDays: string | null;
};

export type PublicDeliveryZone = Omit<DeliveryZone, "charge"> & { charge: string };

export type PaymentMethodId = (typeof CHECKOUT_PAYMENT_METHODS)[number];

export type PublicPaymentMethod = {
  method: string;
  label: string;
  instructions?: string;
  accountType?: string;
  accountNumber?: string;
  bankName?: string;
  accountName?: string;
  branch?: string;
  routingNumber?: string;
};

export type PaymentDetail = {
  label: string;
  value: string;
  copyable: boolean;
};

export type PaymentFields = { paymentSender: string; paymentTransactionId: string };

export type PaymentOption = {
  id: PaymentMethodId;
  title: string;
  description: string;
  instructions: string;
  details: PaymentDetail[];
  advance: boolean;
  action: string;
};

export type PaymentStyle = {
  accepted: string;
  description: string;
};

export type LocationOption = {
  name: string;
  bnName: string;
};

export type CheckoutItemInput = {
  productId: string;
  quantity: number;
};

export type CheckoutPreviewInput = {
  items: CheckoutItemInput[];
  deliveryZoneId?: string;
  couponCode?: string;
  phone?: string;
};

export type AppliedCoupon = {
  id: string;
  code: string;
  discountType: string;
};

export type PublicCheckoutPreview = {
  coupon: AppliedCoupon | null;
  subtotal: string;
  discountAmount: string;
  deliveryCharge: string | null;
  total: string;
};

export type CheckoutPreview = {
  couponCode: string | null;
  subtotal: number;
  discount: number;
  delivery: number | null;
  total: number;
};

export type CouponApplyInput = {
  code: string;
  items: CheckoutItemInput[];
  phone?: string;
  deliveryCharge?: string;
};

export type CouponApplyResult = {
  coupon: AppliedCoupon;
  discountAmount: string;
  freeDelivery: boolean;
};

export type ShippingInput = {
  recipientName: string;
  recipientPhone: string;
  address: string;
  district: string;
  area: string;
  deliveryZoneId: string;
};

export type PlaceOrderInput = {
  items: CheckoutItemInput[];
  shipping: ShippingInput;
  email?: string;
  couponCode?: string;
  customerNote?: string;
  paymentMethod: PaymentMethodId;
  paymentSender?: string;
  paymentTransactionId?: string;
  saveAddress?: boolean;
};

export type StoreOrderItem = {
  id: string;
  productId: string | null;
  productName: string;
  productImage: string | null;
  unitPrice: string;
  quantity: number;
  lineTotal: string;
};

export type StoreOrder = {
  id: string;
  orderNumber: string;
  status: string;
  paymentMethod: PaymentMethodId;
  paymentStatus: string;
  paymentTransactionId: string | null;
  recipientName: string;
  recipientPhone: string;
  address: string;
  district: string;
  area: string;
  deliveryZoneName: string;
  subtotal: string;
  discountAmount: string;
  deliveryCharge: string;
  total: string;
  createdAt: string;
  items: StoreOrderItem[];
};

export type PlaceOrderResult = {
  order: StoreOrder;
  accountCreated: boolean;
};

export type SavedAddress = {
  id: string;
  recipientName: string;
  recipientPhone: string;
  address: string;
  district: string;
  area: string;
  isDefault: boolean;
  deliveryZone: { id: string; isActive: boolean } | null;
};

export type OrderTimelineStep = {
  title: string;
  description: string;
  state: "done" | "now" | "todo";
};
