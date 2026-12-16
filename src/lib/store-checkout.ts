import {
  CHECKOUT_PAYMENT_METHODS,
  GUEST_EMAIL_DOMAIN,
  PAYMENT_DETAIL_LABELS,
  PAYMENT_STYLES,
  SERVER_FIELDS,
} from "@/config/store-checkout";
import { ApiError } from "@/lib/api-client";
import { formatTaka } from "@/lib/utils";
import type { CheckoutField } from "@/lib/validations/checkout";
import type { CartTotals } from "@/types/store-cart";
import type {
  CheckoutPreview,
  DeliveryZone,
  PaymentMethodId,
  PaymentOption,
  PublicCheckoutPreview,
  PublicDeliveryZone,
  PublicPaymentMethod,
} from "@/types/store-checkout";

export const toDeliveryZone = (zone: PublicDeliveryZone): DeliveryZone => ({ ...zone, charge: Number(zone.charge) });

export const toCheckoutPreview = (preview: PublicCheckoutPreview): CheckoutPreview => ({
  couponCode: preview.coupon?.code ?? null,
  subtotal: Number(preview.subtotal),
  discount: Number(preview.discountAmount),
  delivery: preview.deliveryCharge === null ? null : Number(preview.deliveryCharge),
  total: Number(preview.total),
});

const isPaymentMethodId = (method: string): method is PaymentMethodId =>
  (CHECKOUT_PAYMENT_METHODS as readonly string[]).includes(method);

const paymentAction = ({ method, accountType }: PublicPaymentMethod) => {
  if (method === "BANK_TRANSFER") return "Transfer";
  return accountType === "MERCHANT" ? "Use “Payment” to pay" : "Use “Send Money” to send";
};

export const toPaymentOptions = (methods: PublicPaymentMethod[]): PaymentOption[] =>
  methods.flatMap((method) => {
    if (!isPaymentMethodId(method.method)) return [];
    const details = (Object.keys(PAYMENT_DETAIL_LABELS) as (keyof typeof PAYMENT_DETAIL_LABELS)[]).flatMap((key) =>
      method[key] ? [{ label: PAYMENT_DETAIL_LABELS[key], value: String(method[key]), copyable: key === "accountNumber" }] : [],
    );
    return [
      {
        id: method.method,
        title: method.label,
        description: PAYMENT_STYLES[method.method].description,
        instructions: method.instructions ?? "",
        details,
        advance: method.method !== "COD",
        action: paymentAction(method),
      },
    ];
  });

export const resolveZone = (zones: DeliveryZone[], selected: DeliveryZone | null) =>
  zones.find((zone) => zone.id === selected?.id) ?? zones[0] ?? null;

export const deliveryDays = (zone: { estimatedDays: string | null }) => zone.estimatedDays ?? "Within a few days";

export const freeOr = (amount: number) => (amount ? formatTaka(amount) : "FREE");

export const apiErrorDetail = (error: unknown, fallback?: string) => {
  if (!(error instanceof ApiError)) return fallback ?? "Something went wrong. Please try again.";
  return error.fieldErrors[0]?.message ?? error.message;
};

export const toFormErrors = (error: unknown) =>
  error instanceof ApiError
    ? error.fieldErrors.flatMap(({ field, message }) => {
        const name = SERVER_FIELDS[field as keyof typeof SERVER_FIELDS] as CheckoutField | undefined;
        return name ? [{ name, message }] : [];
      })
    : [];

export const accountEmail = (email: string | null | undefined) =>
  email && !email.endsWith(GUEST_EMAIL_DOMAIN) ? email : "";

export function orderAmounts(totals: CartTotals, zone: DeliveryZone | null, preview: CheckoutPreview | null) {
  const subtotal = preview?.subtotal ?? totals.subtotal;
  const delivery = preview?.delivery ?? zone?.charge ?? 0;
  const coupon = preview?.couponCode ? preview.discount : 0;
  const discount = Math.max(0, totals.regular - subtotal);
  const deliverySaving = preview?.couponCode && zone ? Math.max(0, zone.charge - delivery) : 0;
  return {
    count: totals.count,
    regular: totals.regular,
    /** What the products cost after their own discounts, before coupon and delivery */
    subtotal,
    discount,
    coupon,
    delivery,
    total: preview?.total ?? subtotal + delivery,
    savings: discount + coupon + deliverySaving,
  };
}

export type OrderAmounts = ReturnType<typeof orderAmounts>;
