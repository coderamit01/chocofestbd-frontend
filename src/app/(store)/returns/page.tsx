import { PolicyPage } from "@/components/store/policy/policy-page";
import { RETURNS_POLICY } from "@/config/store-policies";
import { policyMetadata } from "@/lib/store-policy";

export const metadata = policyMetadata(RETURNS_POLICY);

export default function ReturnsPage() {
  return <PolicyPage copy={RETURNS_POLICY} />;
}
