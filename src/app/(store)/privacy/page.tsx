import { PolicyPage } from "@/components/store/policy/policy-page";
import { PRIVACY_POLICY } from "@/config/store-policies";
import { policyMetadata } from "@/lib/store-policy";

export const metadata = policyMetadata(PRIVACY_POLICY);

export default function PrivacyPage() {
  return <PolicyPage copy={PRIVACY_POLICY} />;
}
