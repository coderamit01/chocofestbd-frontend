import { serverApiRequest } from "@/lib/server-api";
import type { ShopByCategorySettings } from "@/types/shop-by-category";

export const ShopByCategoryService = {
  get: async () =>
    (await serverApiRequest<ShopByCategorySettings>("/settings/shop-by-category")).data ?? { categoryIds: [] },

  save: (value: ShopByCategorySettings) =>
    serverApiRequest<ShopByCategorySettings>("/settings/shop-by-category", { method: "PUT", body: JSON.stringify(value) }),
};
