import { PRODUCT_IMAGE_FALLBACK } from "@/config/store-catalog";
import type { PaginationMeta } from "@/types/api";
import type {
  PublicBrand,
  PublicProduct,
  PublicProductDetail,
  PublicReview,
  StoreBrand,
  StoreReview,
} from "@/types/store-catalog";
import type {
  ProductDetail,
  ProductListItem,
  ProductRef,
  ProductSpec,
  ProductSummary,
} from "@/types/store-product";

type PriceFields = { price: string | number; discountPrice: string | number | null };

type StockFields = Pick<PublicProduct, "stock" | "manageStock" | "stockStatus">;

export const toPrices = ({ price, discountPrice }: PriceFields) => {
  const regular = Number(price);
  const discount = discountPrice === null ? null : Number(discountPrice);
  const onSale = discount !== null && discount < regular;

  return { price: onSale ? discount : regular, oldPrice: onSale ? regular : undefined };
};

export const toStock = ({ stock, manageStock, stockStatus }: StockFields) =>
  manageStock ? Math.max(0, stock) : stockStatus === "IN_STOCK" ? null : 0;

export const toProductSummary = (product: PublicProduct): ProductSummary => ({
  id: product.id,
  slug: product.slug,
  name: product.name,
  image: product.thumbnail ?? product.image ?? PRODUCT_IMAGE_FALLBACK,
  ...toPrices(product),
  stock: toStock(product),
});

export const toProductListItem = (product: PublicProduct): ProductListItem => ({
  ...toProductSummary(product),
  rating: Number(product.averageRating),
  reviewCount: product.reviewCount,
  isFeatured: product.isFeatured,
  updatedAt: product.updatedAt,
  brand: product.brand,
  category: product.category,
});

export const toProductSnapshot = ({ id, slug, name, image, price, oldPrice, stock }: ProductSummary): ProductSummary => ({
  id,
  slug,
  name,
  image,
  price,
  oldPrice,
  stock,
});

export const parseProductSpecs = (text: string | null): ProductSpec[] =>
  (text ?? "").split("\n").flatMap((line) => {
    const [label, ...rest] = line.split(":");
    const value = rest.join(":").trim();
    return label.trim() && value ? [{ label: label.trim(), value }] : [];
  });

export const toProductDetail = (product: PublicProductDetail, parent: ProductRef | null = null): ProductDetail => {
  const image = product.image ?? PRODUCT_IMAGE_FALLBACK;
  const gallery = product.imageGallery.map(({ id, url, alt }) => ({ id, url, alt: alt?.trim() || product.name }));

  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    image,
    ...toPrices(product),
    stock: toStock(product),
    rating: Number(product.averageRating),
    reviewCount: product.reviewCount,
    isFeatured: product.isFeatured,
    updatedAt: product.updatedAt,
    brand: product.brand,
    category: product.category && { ...product.category, parent },
    sku: product.sku,
    shortDescription: product.shortDescription,
    description: product.description,
    images: [{ id: product.id, url: image, alt: product.name }, ...gallery],
    specs: parseProductSpecs(product.shortDescription),
    tags: product.tags,
    soldCount: product.soldCount,
    lowStockThreshold: product.lowStockThreshold,
    metaTitle: product.metaTitle,
    metaDescription: product.metaDescription,
    metaImage: product.metaImage,
  };
};

export const toStoreBrand = ({ _count, ...brand }: PublicBrand): StoreBrand => ({
  ...brand,
  productCount: _count.products,
});

export const toStoreReview = (review: PublicReview): StoreReview => ({
  id: review.id,
  rating: review.rating,
  comment: review.comment,
  image: review.image,
  verified: review.isVerifiedPurchase,
  createdAt: review.createdAt,
  author: review.user,
});

export const emptyPageMeta = (limit = 20): PaginationMeta => ({ page: 1, limit, total: 0, totalPages: 0 });

export const queryString = (query: object) =>
  new URLSearchParams(
    Object.entries(query)
      .filter(([, value]) => value !== undefined && value !== "")
      .map(([key, value]) => [key, String(value)]),
  ).toString();
