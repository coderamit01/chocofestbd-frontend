export type PageSummary = {
  id: string;
  title: string;
  slug: string;
  metaDescription: string;
  thumbnail: string | null;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
};

export type Page = PageSummary & { content: string };

export type PageFormValues = {
  title: string;
  slug: string;
  content: string;
  metaDescription: string;
  isPublished: boolean;
};

export type PublicPage = {
  title: string;
  slug: string;
  content: string;
  metaDescription: string;
  thumbnail: string | null;
  updatedAt: string;
};

export type PublishedPageLink = Pick<PublicPage, "title" | "slug" | "thumbnail" | "updatedAt">;
