export type ProductRef = {
  id: string;
  name: string;
  slug: string;
};

export type ProductSummary = {
  id: string;
  slug: string;
  name: string;
  image: string;
  price: number;
  oldPrice?: number;
  tag?: string;
  stock: number | null;
};

export type ProductListItem = ProductSummary & {
  rating: number;
  reviewCount: number;
  isFeatured: boolean;
  updatedAt: string;
  brand: ProductRef | null;
  category: ProductRef | null;
};

export type ProductImage = {
  id: string;
  url: string;
  alt: string;
};

export type ProductSpec = {
  label: string;
  value: string;
};

export type ProductDetailCategory = ProductRef & {
  parent: ProductRef | null;
};

export type ProductDetail = Omit<ProductListItem, "category"> & {
  sku: string | null;
  shortDescription: string | null;
  description: string | null;
  images: ProductImage[];
  specs: ProductSpec[];
  category: ProductDetailCategory | null;
  tags: ProductRef[];
  soldCount: number;
  lowStockThreshold: number;
  metaTitle: string | null;
  metaDescription: string | null;
  metaImage: string | null;
};
