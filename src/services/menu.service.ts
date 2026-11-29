import { serverApiRequest } from "@/lib/server-api";
import type { Menus } from "@/types/menu";

export const MenuService = {
  getMenus: async () => (await serverApiRequest<Menus>("/settings/menus")).data as Menus,

  saveMenus: (menus: Menus) => serverApiRequest<Menus>("/settings/menus", { method: "PUT", body: JSON.stringify(menus) }),
};
