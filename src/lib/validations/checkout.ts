import * as z from "zod";
import { CHECKOUT_NOTE_MAX, CHECKOUT_PAYMENT_METHODS } from "@/config/store-checkout";

const BD_PHONE = /^01[3-9]\d{8}$/;

export const CHECKOUT_FIELD_LABELS = {
  phone: "Mobile number",
  name: "Full name",
  district: "District",
  area: "Area",
  address: "Address",
  email: "Email",
  note: "Order note",
  paymentMethod: "Payment method",
  paymentSender: "Sender number",
  paymentTransactionId: "Transaction ID",
} as const;

export type CheckoutField = keyof typeof CHECKOUT_FIELD_LABELS;

export const checkoutSchema = z
  .object({
    phone: z.string().regex(BD_PHONE, { error: "Enter an 11-digit number like 01712345678" }),
    name: z
      .string()
      .trim()
      .min(2, { error: "Enter your full name" })
      .max(100, { error: "Name must be at most 100 characters" }),
    district: z.string().min(1, { error: "Choose your district" }),
    area: z.string().min(1, { error: "Choose your area" }),
    address: z
      .string()
      .trim()
      .min(5, { error: "Add house & road so the rider can find you" })
      .max(300, { error: "Address must be at most 300 characters" }),
    email: z.union([z.literal(""), z.email({ error: "Enter a valid email or leave it empty" })]),
    note: z.string().max(CHECKOUT_NOTE_MAX, { error: `Note must be at most ${CHECKOUT_NOTE_MAX} characters` }),
    paymentMethod: z.enum(CHECKOUT_PAYMENT_METHODS, { error: "Select a payment method" }),
    paymentSender: z.string().trim(),
    paymentTransactionId: z.string().trim(),
  })
  .superRefine((data, ctx) => {
    if (data.paymentMethod === "COD") return;

    if (!data.paymentSender) {
      ctx.addIssue({ code: "custom", path: ["paymentSender"], message: "Enter the number you sent money from" });
    } else if (data.paymentMethod !== "BANK_TRANSFER" && !BD_PHONE.test(data.paymentSender)) {
      ctx.addIssue({ code: "custom", path: ["paymentSender"], message: "Enter an 11-digit number like 01712345678" });
    } else if (data.paymentSender.length > 30) {
      ctx.addIssue({ code: "custom", path: ["paymentSender"], message: "Must be at most 30 characters" });
    }

    if (!/^[A-Za-z0-9-]{6,30}$/.test(data.paymentTransactionId)) {
      ctx.addIssue({
        code: "custom",
        path: ["paymentTransactionId"],
        message: "Enter the 6 to 30 character transaction ID",
      });
    }
  });

export type CheckoutValues = z.input<typeof checkoutSchema>;

export type CheckoutData = z.output<typeof checkoutSchema>;

export const isValidPhone = (phone: string) => BD_PHONE.test(phone);
