import type { Metadata } from "next";
import { StoreShell } from "@/components/store/shared/store-shell";
import { storeMetadata } from "@/lib/store-metadata";
import { getStoreSettings } from "@/services/store-setting.service";

export async function generateMetadata(): Promise<Metadata> {
  return storeMetadata(await getStoreSettings());
}

export default function StoreLayout({ children }: LayoutProps<"/">) {
  return <StoreShell>{children}</StoreShell>;
}
