import { CUSTOMER_PASSWORD_MIN } from "@/config/customer-auth";

export const passwordHint = (password: string) => {
  if (!password) return `Use ${CUSTOMER_PASSWORD_MIN} or more characters.`;
  if (password.length < CUSTOMER_PASSWORD_MIN) return `${CUSTOMER_PASSWORD_MIN - password.length} more characters needed.`;
  return "Looks good.";
};
