import { MAX_LINE_QUANTITY, ORDER_SOURCES } from "@/config/new-order";
import { money, toEnglishDigits } from "@/lib/order-display";
import { formatTaka } from "@/lib/utils";
import type { NewOrderErrors, NewOrderField, NewOrderForm, NewOrderLine, NewOrderTotals } from "@/types/new-order";
import type { CreateOrderPayload, OrderProductOption, OrderZoneOption } from "@/types/order";

export const EMPTY_NEW_ORDER: NewOrderForm = {
  source: "",
  sourceOther: "",
  name: "",
  phone: "",
  address: "",
  district: "",
  area: "",
  zoneId: "",
  lines: [],
  customerNote: "",
  staffNote: "",
  method: "COD",
  sender: "",
  transactionId: "",
  coupon: "",
  discount: "",
};

export const cleanPhone = (value: string) =>
  toEnglishDigits(value)
    .replace(/\D/g, "")
    .replace(/^88(?=0)/, "")
    .slice(0, 11);

export const cleanAmount = (value: string) => toEnglishDigits(value).replace(/\D/g, "").slice(0, 7);

export const isPhone = (phone: string) => /^01[3-9]\d{8}$/.test(phone);

const isTransactionId = (value: string) => /^[A-Z0-9-]{6,30}$/i.test(value.trim());

const FIELD_NAMES: Record<NewOrderField, string> = {
  source: "order source",
  items: "add at least one product",
  phone: "phone number",
  name: "customer name",
  address: "delivery address",
  location: "district and area",
  zone: "delivery zone",
  sender: "payment number",
  transactionId: "transaction ID",
  coupon: "coupon",
};

export const errorSummary = (errors: NewOrderErrors) =>
  (Object.keys(FIELD_NAMES) as NewOrderField[])
    .filter((field) => errors[field])
    .map((field) => FIELD_NAMES[field])
    .join(", ");

export const sourceName = (form: NewOrderForm) =>
  form.source === "other" ? form.sourceOther.trim() : (ORDER_SOURCES.find((item) => item.value === form.source)?.label ?? "");

export const isOnlinePayment = (form: NewOrderForm) => form.method !== "COD";

export const maxQuantity = (product: OrderProductOption) => Math.min(product.stock ?? MAX_LINE_QUANTITY, MAX_LINE_QUANTITY);

export const stockLabel = (product: OrderProductOption) => {
  if (!product.available) return "out of stock";
  return product.stock === null ? "in stock" : `${product.stock} in stock`;
};

export const orderLines = (form: NewOrderForm, products: OrderProductOption[]): NewOrderLine[] =>
  form.lines.flatMap(({ productId, quantity }) => {
    const product = products.find((item) => item.id === productId);
    return product ? [{ product, quantity }] : [];
  });

export function orderTotals(
  form: NewOrderForm,
  lines: NewOrderLine[],
  zone: OrderZoneOption | undefined,
  coupon: { discount: number; delivery: number | null }
): NewOrderTotals {
  const subtotal = lines.reduce((sum, line) => sum + money(line.product.price) * line.quantity, 0);
  const delivery = zone ? (coupon.delivery ?? money(zone.charge)) : 0;
  const discount = Math.min(subtotal, coupon.discount + money(form.discount));
  const total = subtotal - discount + delivery;
  const paid = isOnlinePayment(form) ? total : 0;

  return {
    units: lines.reduce((sum, line) => sum + line.quantity, 0),
    subtotal,
    discount,
    delivery,
    total,
    paid,
    due: total - paid,
  };
}

export function validateNewOrder(
  form: NewOrderForm,
  context: { lines: NewOrderLine[]; zone: OrderZoneOption | undefined; district: string; area: string; couponFailed: boolean }
): NewOrderErrors {
  const address = form.address.trim();
  const online = isOnlinePayment(form);

  return {
    source: !sourceName(form),
    name: form.name.trim().length < 2,
    phone: !isPhone(form.phone),
    address: address.length < 5,
    location: address.length >= 5 && !(context.district && context.area),
    zone: !context.zone,
    items: !context.lines.length,
    sender: online && (form.method === "BANK_TRANSFER" ? !form.sender.trim() : !isPhone(form.sender)),
    transactionId: online && !isTransactionId(form.transactionId),
    coupon: context.couponFailed,
  };
}

export function newOrderPayload(
  form: NewOrderForm,
  { lines, district, area, couponCode }: { lines: NewOrderLine[]; district: string; area: string; couponCode: string }
): CreateOrderPayload {
  const customerNote = form.customerNote.trim();
  const staffNote = form.staffNote.trim();
  const discount = money(form.discount);

  return {
    recipientName: form.name.trim(),
    recipientPhone: form.phone,
    address: form.address.trim(),
    district,
    area,
    deliveryZoneId: form.zoneId,
    items: lines.map((line) => ({ productId: line.product.id, quantity: line.quantity })),
    paymentMethod: form.method,
    source: sourceName(form),
    ...(couponCode && { couponCode }),
    ...(customerNote && { customerNote }),
    ...(staffNote && { staffNote }),
    ...(discount > 0 && { extraDiscount: discount }),
    ...(isOnlinePayment(form) && {
      paymentSender: form.sender.trim(),
      paymentTransactionId: form.transactionId.trim().toUpperCase(),
    }),
  };
}

export const paymentOutcome = (totals: NewOrderTotals) => (totals.due > 0 ? `Collect ${formatTaka(totals.due)} on delivery` : "Fully paid");
