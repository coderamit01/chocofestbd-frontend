"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Icon } from "@/components/shared/icon";
import { StoreButton } from "@/components/store/ui/store-button";
import { cartActions } from "@/hooks/use-store-cart";
import { apiErrorMessage } from "@/lib/api-client";
import { isActiveOrder, itemsLabel, orderProducts, orderTrackHref } from "@/lib/store-account";
import { productHref } from "@/lib/store-product";
import { accountApi } from "@/services/store-account.client";
import { fetchStoreProducts } from "@/services/store-product.client";
import type { CustomerOrder } from "@/types/store-order";

const ACTION_CLASS = "px-3.5 max-[900px]:flex-1";

const loadOrderProducts = async (orderId: string) => {
  const { data } = await accountApi.order(orderId);
  return data ? orderProducts(data) : [];
};

export function OrderActions({ order }: { order: CustomerOrder }) {
  const router = useRouter();
  const [buying, startBuying] = useTransition();
  const [reviewing, startReviewing] = useTransition();

  const buyAgain = () =>
    startBuying(async () => {
      try {
        const lines = await loadOrderProducts(order.id);
        const added = lines.filter(({ product, quantity }) => cartActions.add(product, quantity)).length;
        if (added) toast.success("Added to cart", { description: `${itemsLabel(added)} from ${order.number}` });
        else if (!lines.length) toast.error("These products are no longer available");
      } catch (error) {
        toast.error(apiErrorMessage(error));
      }
    });

  const review = () =>
    startReviewing(async () => {
      try {
        const [line] = await loadOrderProducts(order.id);
        const matches = line ? await fetchStoreProducts({ searchTerm: line.product.name, limit: 20 }) : [];
        const product = matches.find((item) => item.id === line?.product.id);
        if (product) router.push(`${productHref(product)}#reviews`);
        else toast.error("This product is no longer available");
      } catch (error) {
        toast.error(apiErrorMessage(error));
      }
    });

  return (
    <div className="flex gap-2 max-[900px]:w-full">
      {isActiveOrder(order.status) && (
        <StoreButton href={orderTrackHref(order)} size="sm" className={ACTION_CLASS}>
          <Icon name="truck" size={15} strokeWidth={1.8} />
          Track
        </StoreButton>
      )}
      <StoreButton variant="ghost" size="sm" className={ACTION_CLASS} loading={buying} onClick={buyAgain}>
        <Icon name="refresh" size={15} strokeWidth={1.8} />
        Buy again
      </StoreButton>
      {order.status === "DELIVERED" && (
        <StoreButton variant="ghost" size="sm" className={ACTION_CLASS} loading={reviewing} onClick={review}>
          <Icon name="star" size={15} strokeWidth={1.8} />
          Review
        </StoreButton>
      )}
    </div>
  );
}
