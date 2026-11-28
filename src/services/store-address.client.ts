import { apiRequest } from "@/lib/api-client";
import type { AddressValues, LocationOption, SavedAddress } from "@/types/store-account";

const addressPath = (addressId: string) => `/addresses/${encodeURIComponent(addressId)}`;

export const addressApi = {
  create: (values: AddressValues) =>
    apiRequest<SavedAddress>("/addresses", { method: "POST", body: JSON.stringify(values) }),
  update: (addressId: string, values: AddressValues) =>
    apiRequest<SavedAddress>(addressPath(addressId), { method: "PUT", body: JSON.stringify(values) }),
  setDefault: (addressId: string) => apiRequest<SavedAddress>(`${addressPath(addressId)}/default`, { method: "PATCH" }),
  remove: (addressId: string) => apiRequest<null>(addressPath(addressId), { method: "DELETE" }),
  areas: (district: string) =>
    apiRequest<LocationOption[]>(`/locations/districts/${encodeURIComponent(district)}/area`),
};
