import { getStoreSettings } from "@/services/store-setting.service";
import { StoreTracking } from "./store-tracking";

export async function StoreTrackingTags() {
  const { tracking } = await getStoreSettings();
  return <StoreTracking tracking={tracking} />;
}
