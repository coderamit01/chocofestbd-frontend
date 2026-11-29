import { apiRequest } from "@/lib/api-client";
import type {
  CheckoutPreviewInput,
  CouponApplyInput,
  CouponApplyResult,
  LocationOption,
  PlaceOrderInput,
  PlaceOrderResult,
  PublicCheckoutPreview,
  SavedAddress,
} from "@/types/store-checkout";

const post = <T>(path: string, body: object, signal?: AbortSignal) =>
  apiRequest<T>(path, { method: "POST", body: JSON.stringify(body), cache: "no-store", signal });

export const checkoutApi = {
  preview: (input: CheckoutPreviewInput, signal?: AbortSignal) =>
    post<PublicCheckoutPreview>("/orders/preview", input, signal),
  applyCoupon: (input: CouponApplyInput) => post<CouponApplyResult>("/coupons/apply", input),
  placeOrder: (input: PlaceOrderInput) => post<PlaceOrderResult>("/orders", input),
  areas: (district: string) =>
    apiRequest<LocationOption[]>(`/locations/districts/${encodeURIComponent(district)}/area`),
  addresses: () => apiRequest<SavedAddress[]>("/addresses", { cache: "no-store" }),
};
