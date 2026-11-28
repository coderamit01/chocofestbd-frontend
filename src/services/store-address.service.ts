import { cacheLife } from "next/cache";
import { apiRequest } from "@/lib/api-client";
import { serverApiRequest } from "@/lib/server-api";
import type { AddressZone, LocationOption, SavedAddress } from "@/types/store-account";

export async function getMyAddresses(): Promise<SavedAddress[]> {
  try {
    const { data } = await serverApiRequest<SavedAddress[]>("/addresses");
    return data ?? [];
  } catch {
    return [];
  }
}

export async function getAddressDistricts(): Promise<LocationOption[]> {
  "use cache";
  cacheLife("days");

  try {
    const { data } = await apiRequest<LocationOption[]>("/locations/districts");
    return data ?? [];
  } catch {
    return [];
  }
}

export async function getAddressZones(): Promise<AddressZone[]> {
  "use cache";
  cacheLife("minutes");

  try {
    const { data } = await apiRequest<AddressZone[]>("/delivery-zones");
    return data ?? [];
  } catch {
    return [];
  }
}
