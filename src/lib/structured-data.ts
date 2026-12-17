import { SEO_CURRENCY, SEO_SITE_NAME } from "@/config/seo";
import { absoluteUrl } from "@/lib/site-url";
import { isInStock, productHref } from "@/lib/store-product";
import type { StoreReviewPage } from "@/types/store-catalog";
import type { ProductDetail, ProductSummary } from "@/types/store-product";
import type { PublicStoreSettings } from "@/types/store-settings";

const CONTEXT = "https://schema.org";
const STORE_ID = absoluteUrl("/#store");

const plainText = (html: string) =>
  html
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();

const absoluteImage = (src: string) => (src.startsWith("/") ? absoluteUrl(src) : src);

export const breadcrumbData = (items: { label: string; href?: string }[]) => ({
  "@context": CONTEXT,
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.label,
    ...(item.href && { item: absoluteUrl(item.href) }),
  })),
});

export const itemListData = (name: string, products: ProductSummary[], offset = 0) => ({
  "@context": CONTEXT,
  "@type": "ItemList",
  name,
  numberOfItems: products.length,
  itemListElement: products.map((product, index) => ({
    "@type": "ListItem",
    position: offset + index + 1,
    name: product.name,
    url: absoluteUrl(productHref(product)),
  })),
});

const reviewData = ({ rating, reviewCount, reviews }: StoreReviewPage) =>
  reviewCount > 0 && rating > 0
    ? {
        aggregateRating: { "@type": "AggregateRating", ratingValue: rating, reviewCount },
        review: reviews
          .filter((review) => review.comment)
          .map((review) => ({
            "@type": "Review",
            author: { "@type": "Person", name: review.author.name },
            datePublished: review.createdAt,
            reviewBody: review.comment,
            reviewRating: { "@type": "Rating", ratingValue: review.rating, bestRating: 5 },
          })),
      }
    : {};

export const productData = (product: ProductDetail, description: string, reviews: StoreReviewPage) => ({
  "@context": CONTEXT,
  "@type": "Product",
  name: product.name,
  description: (product.description && plainText(product.description).slice(0, 5000)) || description,
  image: [...new Set(product.images.map((image) => absoluteImage(image.url)))],
  ...(product.sku && { sku: product.sku }),
  ...(product.brand && { brand: { "@type": "Brand", name: product.brand.name } }),
  ...(product.category && { category: product.category.name }),
  offers: {
    "@type": "Offer",
    url: absoluteUrl(productHref(product)),
    price: product.price,
    priceCurrency: SEO_CURRENCY,
    availability: `${CONTEXT}/${isInStock(product) ? "InStock" : "OutOfStock"}`,
    itemCondition: `${CONTEXT}/NewCondition`,
    seller: { "@type": "Organization", name: SEO_SITE_NAME },
  },
  ...reviewData(reviews),
});

export const storeData = ({ general, social }: PublicStoreSettings) => {
  const name = general.storeName || SEO_SITE_NAME;
  const profiles = [social.facebook, social.instagram, social.youtube, social.tiktok].filter(Boolean);
  const phone = general.phone || general.whatsapp;

  return {
    "@context": CONTEXT,
    "@graph": [
      {
        "@type": "OnlineStore",
        "@id": STORE_ID,
        name,
        url: absoluteUrl("/"),
        logo: general.logo ?? absoluteUrl("/brand/logo.png"),
        ...(general.email && { email: general.email }),
        ...(phone && {
          contactPoint: { "@type": "ContactPoint", contactType: "customer service", telephone: `+88${phone}`, areaServed: "BD" },
        }),
        ...(general.address && {
          address: { "@type": "PostalAddress", streetAddress: general.address, addressCountry: "BD" },
        }),
        ...(profiles.length && { sameAs: profiles }),
      },
      {
        "@type": "WebSite",
        "@id": absoluteUrl("/#website"),
        url: absoluteUrl("/"),
        name,
        publisher: { "@id": STORE_ID },
      },
    ],
  };
};
