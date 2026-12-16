import type { CheckoutPaymentMethod } from "@/types/order";

export type OrderSourceKey = "facebook" | "whatsapp" | "instagram" | "phone" | "other";

export type OrderSource = { value: OrderSourceKey; label: string; color: string; path: string; strokeWidth?: number };

export const ORDER_SOURCES: OrderSource[] = [
  {
    value: "facebook",
    label: "Facebook",
    color: "#1877F2",
    path: "M14 8.5V6.8c0-.8.5-1 1-1h2V2.5h-2.8C11.1 2.5 10 4.6 10 6.6v1.9H7.5V12H10v9.5h4V12h2.7l.4-3.5z",
  },
  {
    value: "whatsapp",
    label: "WhatsApp",
    color: "#25D366",
    path: "M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3zm0 1.6a7.4 7.4 0 1 1-3.9 13.7l-.3-.2-2.7.7.7-2.6-.2-.3A7.4 7.4 0 0 1 12 4.6zm-3 3.6c-.2 0-.5 0-.7.3-.3.3-1 .9-1 2.2s1 2.6 1.1 2.8c.1.2 2 3.1 4.9 4.2 2.4.9 2.9.7 3.4.7.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3l-2-1c-.3-.1-.5-.1-.7.1l-.9 1.2c-.2.2-.3.2-.6.1-1.6-.8-2.6-1.4-3.6-3.2-.3-.5.3-.4.8-1.4.1-.2 0-.3 0-.5l-.9-2.1c-.2-.6-.5-.5-.7-.5H9z",
  },
  {
    value: "instagram",
    label: "Instagram",
    color: "#D6249F",
    path: "M12 7.3a4.7 4.7 0 1 0 0 9.4 4.7 4.7 0 0 0 0-9.4zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm6-7.9a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0zM12 4.6c2.4 0 2.7 0 3.6.1 2.4.1 3.6 1.2 3.7 3.7.1.9.1 1.2.1 3.6s0 2.7-.1 3.6c-.1 2.4-1.2 3.6-3.7 3.7-.9.1-1.2.1-3.6.1s-2.7 0-3.6-.1c-2.5-.1-3.6-1.3-3.7-3.7-.1-.9-.1-1.2-.1-3.6s0-2.7.1-3.6c.1-2.5 1.2-3.6 3.7-3.7.9-.1 1.2-.1 3.6-.1zM12 3c-2.4 0-2.8 0-3.7.1-3.3.1-5.1 2-5.2 5.2C3 9.2 3 9.6 3 12s0 2.8.1 3.7c.1 3.3 2 5.1 5.2 5.2.9.1 1.3.1 3.7.1s2.8 0 3.7-.1c3.3-.1 5.1-2 5.2-5.2.1-.9.1-1.3.1-3.7s0-2.8-.1-3.7c-.1-3.3-2-5.1-5.2-5.2C14.8 3 14.4 3 12 3z",
  },
  {
    value: "phone",
    label: "Phone",
    color: "#5f5450",
    path: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z",
    strokeWidth: 1.8,
  },
  { value: "other", label: "Others", color: "#5f5450", path: "M5 12h.01M12 12h.01M19 12h.01", strokeWidth: 3 },
];

export const MAIN_PAYMENT_METHODS: CheckoutPaymentMethod[] = ["COD", "BKASH", "NAGAD"];

export const MAX_LINE_QUANTITY = 50;
export const PRODUCT_RESULT_LIMIT = 6;

export const NEW_ORDER_DRAFT_KEY = "chocofest-new-order-draft";
