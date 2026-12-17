import { BEST_SELLING, OFFER_FOR_YOU } from "@/config/store-home";
import { toProductSnapshot } from "@/lib/store-catalog";
import { getStoreCollectionProducts } from "@/services/store-collection.service";

const collectionCards = async (slug: string, count: number) => (await getStoreCollectionProducts(slug, count)).map(toProductSnapshot);

export const getBestSellingProducts = () => collectionCards(BEST_SELLING.collectionSlug, BEST_SELLING.count);

export const getOfferProducts = () => collectionCards(OFFER_FOR_YOU.collectionSlug, OFFER_FOR_YOU.count);
