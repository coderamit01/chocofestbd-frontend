import type { PaginationMeta } from "@/types/api";
import type { ProductListItem, ProductRef } from "@/types/store-product";

type StockStatus = "IN_STOCK" | "OUT_OF_STOCK";

export type PublicProduct = {
  id: string;
  name: string;
  slug: string;
  image: string | null;
  thumbnail: string | null;
  price: string;
  discountPrice: string | null;
  stock: number;
  manageStock: boolean;
  stockStatus: StockStatus;
  isFeatured: boolean;
  averageRating: string | number;
  reviewCount: number;
  updatedAt: string;
  category: ProductRef | null;
  brand: ProductRef | null;
};

export type PublicProductDetail = Omit<PublicProduct, "thumbnail"> & {
  sku: string | null;
  shortDescription: string | null;
  description: string | null;
  lowStockThreshold: number;
  status: string;
  tags: ProductRef[];
  imageGallery: { id: string; url: string; alt: string | null; sortOrder: number }[];
  soldCount: number;
  metaTitle: string | null;
  metaDescription: string | null;
  metaImage: string | null;
  createdAt: string;
};

export type StoreProductSort = "newest" | "price_low" | "price_high" | "popular" | "rating";

export type StoreProductQuery = {
  page?: number;
  limit?: number;
  searchTerm?: string;
  sortBy?: StoreProductSort;
  category?: string;
  brand?: string;
  tag?: string;
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
  inStock?: boolean;
  isFeatured?: boolean;
};

export type StoreProductPage = {
  products: ProductListItem[];
  meta: PaginationMeta;
};

export type StoreBrand = {
  id: string;
  name: string;
  slug: string;
  logo: string | null;
  description: string | null;
  country: string | null;
  metaTitle: string | null;
  metaDescription: string | null;
  metaImage: string | null;
  updatedAt: string;
  productCount: number;
};

export type PublicBrand = Omit<StoreBrand, "productCount"> & {
  _count: { products: number };
};

export type PublicReview = {
  id: string;
  rating: number;
  comment: string | null;
  image: string | null;
  isVerifiedPurchase: boolean;
  createdAt: string;
  updatedAt: string;
  user: { name: string; image: string | null };
};

export type ReviewBreakdown = {
  rating: number;
  count: number;
};

export type PublicReviewData = {
  summary: { averageRating: string; reviewCount: number; breakdown: ReviewBreakdown[] };
  reviews: PublicReview[];
};

export type StoreReview = {
  id: string;
  rating: number;
  comment: string | null;
  image: string | null;
  verified: boolean;
  createdAt: string;
  author: { name: string; image: string | null };
};

export type StoreReviewSort = "newest" | "oldest" | "highest" | "lowest";

export type StoreReviewQuery = {
  page?: number;
  limit?: number;
  sort?: StoreReviewSort;
  rating?: number;
  verified?: boolean;
  withImage?: boolean;
};

export type StoreReviewPage = {
  rating: number;
  reviewCount: number;
  breakdown: ReviewBreakdown[];
  reviews: StoreReview[];
  meta: PaginationMeta;
};
