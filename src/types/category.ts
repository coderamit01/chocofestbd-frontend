export type Category = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image: string | null;
  parent: { id: string; name: string; slug: string } | null;
  sortOrder: number;
  isActive: boolean;
  metaTitle: string | null;
  metaDescription: string | null;
  metaImage: string | null;
  deletedAt: string | null;
  createdAt: string;
  updatedAt: string;
  _count: { children: number; products: number };
};

export type CategoryFormValues = {
  name: string;
  parentId: string;
  sortOrder: string;
  description: string;
  isActive: boolean;
  metaTitle: string;
  metaDescription: string;
  image: File | null;
  removeImage: boolean;
};

export type PublicCategoryNode = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image: string | null;
  parentId: string | null;
  sortOrder: number;
  updatedAt: string;
  _count?: { products: number };
  children: PublicCategoryNode[];
};

export type PublicCategoryDetail = Omit<PublicCategoryNode, "children"> & {
  metaTitle: string | null;
  metaDescription: string | null;
  metaImage: string | null;
  parent: { id: string; name: string; slug: string } | null;
  children: { id: string; name: string; slug: string; image: string | null }[];
};
