import { PolicyPage } from "@/components/store/policy/policy-page";
import { TERMS_POLICY } from "@/config/store-policies";
import { policyMetadata } from "@/lib/store-policy";

export const metadata = policyMetadata(TERMS_POLICY);

export default function TermsPage() {
  return <PolicyPage copy={TERMS_POLICY} />;
}
