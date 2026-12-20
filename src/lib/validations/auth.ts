import * as z from "zod";
import { CUSTOMER_PASSWORD_MIN } from "@/config/customer-auth";

const emailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(1, { error: "Enter your email address." })
  .pipe(z.email({ error: "Enter a valid email address." }));

export const signUpSchema = z.object({
  name: z.string().trim().min(2, { error: "Enter your name." }),
  email: emailSchema,
  phone: z
    .string()
    .trim()
    .regex(/^(01[3-9]\d{8})?$/, { error: "Enter an 11-digit number starting with 01, or leave it empty." })
    .transform((value) => (value ? `+88${value}` : undefined)),
  password: z
    .string()
    .min(CUSTOMER_PASSWORD_MIN, { error: `Use ${CUSTOMER_PASSWORD_MIN} or more characters.` })
    .max(128, { error: "Password must be at most 128 characters." }),
});

export type SignUpInput = z.input<typeof signUpSchema>;
export type SignUpValues = z.output<typeof signUpSchema>;

export const signInSchema = z.object({
  email: emailSchema,
  password: z
    .string()
    .min(1, { error: "Enter your password." })
    .max(128, { error: "Password must be at most 128 characters." }),
  rememberMe: z.boolean(),
});

export type SignInInput = z.input<typeof signInSchema>;
export type SignInValues = z.output<typeof signInSchema>;
