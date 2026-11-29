import { BEST_SELLING, OFFER_FOR_YOU } from "@/config/store-home";
import { getStoreCollectionProducts } from "@/services/store-collection.service";

export const getBestSellingProducts = () => getStoreCollectionProducts(BEST_SELLING.collectionSlug, BEST_SELLING.count);

export const getOfferProducts = () => getStoreCollectionProducts(OFFER_FOR_YOU.collectionSlug, OFFER_FOR_YOU.count);
