import type { PaymentMethodId, PaymentStyle } from "@/types/store-checkout";

export const CHECKOUT_PAYMENT_METHODS = ["COD", "BKASH", "NAGAD", "ROCKET", "BANK_TRANSFER"] as const;

export const PAYMENT_STYLES: Record<PaymentMethodId, PaymentStyle> = {
  COD: {
    mark: "COD",
    logo: "bg-[#1f8a4c] text-[11px]",
    accepted: "text-[#1f8a4c]",
    description: "Pay the rider when your parcel arrives",
  },
  BKASH: {
    mark: "b",
    logo: "bg-[#e2136e] text-xl",
    accepted: "text-[#e2136e]",
    description: "Send money from your bKash account",
  },
  NAGAD: {
    mark: "N",
    logo: "bg-[#f6921e] text-xl",
    accepted: "text-[#f6921e]",
    description: "Send money from your Nagad account",
  },
  ROCKET: {
    mark: "R",
    logo: "bg-[#8c3494] text-xl",
    accepted: "text-[#8c3494]",
    description: "Send money from your Rocket account",
  },
  BANK_TRANSFER: {
    mark: "BANK",
    logo: "bg-[#1a1f71] text-[10px]",
    accepted: "text-[#1a1f71]",
    description: "Transfer to our bank account",
  },
};

export const ACCEPTED_PAYMENT_LABELS: Record<PaymentMethodId, string> = {
  COD: "COD",
  BKASH: "bKash",
  NAGAD: "Nagad",
  ROCKET: "Rocket",
  BANK_TRANSFER: "Bank",
};

export const PAYMENT_DETAIL_LABELS = {
  accountNumber: "Account number",
  accountType: "Account type",
  bankName: "Bank",
  accountName: "Account name",
  branch: "Branch",
  routingNumber: "Routing number",
} as const;

export const GUEST_EMAIL_DOMAIN = "@guest.chocofestbd.com";

export const PREVIEW_DELAY = 300;

export const CHECKOUT_NOTE_MAX = 500;

export const CHECKOUT_FORM_ID = "checkout-form";

export const EMPTY_CHECKOUT_VALUES = {
  phone: "",
  name: "",
  district: "",
  area: "",
  address: "",
  email: "",
  note: "",
  paymentMethod: "COD",
  paymentSender: "",
  paymentTransactionId: "",
} as const;

export const SERVER_FIELDS = {
  "shipping.recipientPhone": "phone",
  "shipping.recipientName": "name",
  "shipping.district": "district",
  "shipping.area": "area",
  "shipping.address": "address",
  email: "email",
  customerNote: "note",
  paymentMethod: "paymentMethod",
  paymentSender: "paymentSender",
  paymentTransactionId: "paymentTransactionId",
} as const;

export const PAYMENT_LABELS: Record<PaymentMethodId, string> = {
  COD: "Cash on delivery",
  BKASH: "bKash",
  NAGAD: "Nagad",
  ROCKET: "Rocket",
  BANK_TRANSFER: "Bank transfer",
};

/** Thank-you hero decoration: scattered brand-colour dots over a soft peach glow. */
export const ORDER_SUCCESS_CONFETTI = [
  "radial-gradient(circle at 12% 18%, #ffd9c2 0 4px, transparent 5px)",
  "radial-gradient(circle at 86% 22%, #b8d72a 0 4px, transparent 5px)",
  "radial-gradient(circle at 78% 70%, #ee5615 0 3px, transparent 4px)",
  "radial-gradient(circle at 20% 78%, #3d1104 0 3px, transparent 4px)",
  "radial-gradient(circle at 92% 50%, #ffd9c2 0 6px, transparent 7px)",
  "radial-gradient(circle at 6% 52%, #fbe3a6 0 5px, transparent 6px)",
  "radial-gradient(600px 240px at 50% -10%, #fff1e8, transparent 70%)",
].join(", ");
