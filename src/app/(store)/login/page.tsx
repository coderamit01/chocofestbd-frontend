import { CustomerAuthCard } from "@/components/store/auth/customer-auth-card";
import { CustomerLoginForm } from "@/components/store/auth/customer-login-form";
import { CUSTOMER_AUTH_COPY } from "@/config/customer-auth";
import { privateMetadata } from "@/lib/seo";

export const metadata = privateMetadata("Sign in | ChocoFest BD");

const copy = CUSTOMER_AUTH_COPY.login;

export default function LoginPage() {
  return (
    <CustomerAuthCard crumb={copy.crumb} title={copy.title} description={copy.description}>
      <CustomerLoginForm />
    </CustomerAuthCard>
  );
}
