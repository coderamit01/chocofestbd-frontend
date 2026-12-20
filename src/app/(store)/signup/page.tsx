import { CustomerAuthCard } from "@/components/store/auth/customer-auth-card";
import { CustomerSignupForm } from "@/components/store/auth/customer-signup-form";
import { CUSTOMER_AUTH_COPY } from "@/config/customer-auth";
import { privateMetadata } from "@/lib/seo";

export const metadata = privateMetadata("Create account | ChocoFest BD");

const copy = CUSTOMER_AUTH_COPY.signup;

export default function SignupPage() {
  return (
    <CustomerAuthCard crumb={copy.crumb} title={copy.title} description={copy.description}>
      <CustomerSignupForm />
    </CustomerAuthCard>
  );
}
