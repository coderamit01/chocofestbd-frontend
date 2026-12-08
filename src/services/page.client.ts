import { apiRequest } from "@/lib/api-client";
import type { Page } from "@/types/page";

export const PageClient = {
  uploadThumbnail: (pageId: string, file: File) => {
    const body = new FormData();
    body.append("thumbnail", file);
    return apiRequest<Page>(`/pages/${pageId}/thumbnail`, { method: "PUT", body });
  },

  removeThumbnail: (pageId: string) => apiRequest<Page>(`/pages/${pageId}/thumbnail`, { method: "DELETE" }),
};
