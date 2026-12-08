import { PAGE_LIST_LIMIT } from "@/config/pages";
import { serverApiRequest } from "@/lib/server-api";
import type { Page, PageFormValues, PageSummary } from "@/types/page";

const fetchPagesPage = (page: number) => serverApiRequest<PageSummary[]>(`/pages/admin?page=${page}&limit=${PAGE_LIST_LIMIT}`);

export const PageService = {
  getAllPages: async () => {
    const first = await fetchPagesPage(1);
    const totalPages = first.meta?.totalPages ?? 1;
    const rest = await Promise.all(Array.from({ length: Math.max(totalPages - 1, 0) }, (_, index) => fetchPagesPage(index + 2)));
    return [first, ...rest].flatMap((response) => response.data ?? []);
  },

  getPage: (pageId: string) => serverApiRequest<Page>(`/pages/admin/${encodeURIComponent(pageId)}`),

  savePage: (pageId: string | null, payload: Partial<PageFormValues>) =>
    serverApiRequest<Page>(pageId ? `/pages/${pageId}` : "/pages", { method: pageId ? "PUT" : "POST", body: JSON.stringify(payload) }),

  deletePage: (pageId: string) => serverApiRequest(`/pages/${pageId}`, { method: "DELETE" }),
};
