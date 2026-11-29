import { PolicyPage } from "@/components/store/policy/policy-page";
import { DELIVERY_POLICY } from "@/config/store-policies";
import { policyMetadata } from "@/lib/store-policy";

export const metadata = policyMetadata(DELIVERY_POLICY);

export default function DeliveryPage() {
  return <PolicyPage copy={DELIVERY_POLICY} />;
}
