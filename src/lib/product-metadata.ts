import type { Metadata } from "next";
import { SEO_TITLES } from "@/config/seo";
import { joinSentences, seoMetadata, usefulDescription, usefulTitle } from "@/lib/seo";
import { productHref } from "@/lib/store-product";
import { formatTaka } from "@/lib/utils";
import type { ProductDetail } from "@/types/store-product";

const specValue = (product: ProductDetail, label: string) =>
  product.specs.find((spec) => spec.label.toLowerCase() === label)?.value;

const factSentence = (product: ProductDetail) => {
  const facts = [
    ["Weight", specValue(product, "weight")],
    ["Origin", specValue(product, "origin")],
  ].flatMap(([label, value]) => (value ? [`${label}: ${value}`] : []));
  return facts.length ? `${facts.join(", ")}.` : null;
};

export const productDescription = (product: ProductDetail) =>
  usefulDescription(product.metaDescription) ??
  joinSentences([`Buy ${product.name} in Bangladesh for ${formatTaka(product.price)}.`, factSentence(product)]);

export const productMetadata = (product: ProductDetail): Promise<Metadata> =>
  seoMetadata({
    title: SEO_TITLES.product(product.name),
    customTitle: usefulTitle(product.metaTitle, product.name),
    description: productDescription(product),
    path: productHref(product),
    image: product.metaImage ?? product.image,
    imageAlt: product.name,
  });
