import { StoreCard } from "@/components/store/ui/store-card";
import { StoreCardTitle } from "@/components/store/ui/store-card-title";
import { ProductThumb } from "@/components/store/ui/product-thumb";
import { TextLink } from "@/components/store/ui/text-link";
import type { CustomerOrderItem } from "@/types/store-order";

type TrackItemsCardProps = {
  title: string;
  items: CustomerOrderItem[];
};

export function TrackItemsCard({ title, items }: TrackItemsCardProps) {
  return (
    <StoreCard as="section">
      <StoreCardTitle as="h3" size="sm">
        {title}
      </StoreCardTitle>
      <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
        {items.map((item, index) => (
          <li
            key={`${item.name}-${index}`}
            className="flex items-center gap-3 border-b border-dashed border-[#e2d6cd] py-2.5 first:pt-1"
          >
            <span className="relative">
              <ProductThumb src={item.image} alt={item.name} className="bg-[#f6f1ed]" />
              <b
                aria-label={`Quantity ${item.quantity}`}
                className="absolute -top-1.5 -right-1.5 box-border h-5 min-w-5 rounded-full bg-choco px-[5px] text-center font-sans text-[11px] leading-5 font-semibold text-white"
              >
                {item.quantity}
              </b>
            </span>
            <span className="line-clamp-2 flex-1 text-[13.5px] leading-[1.3] font-medium">{item.name}</span>
          </li>
        ))}
      </ul>
      <div className="mt-3.5 flex gap-[18px] border-t border-dashed border-[#f0ebe6] pt-3.5">
        <TextLink href="/contact">Problem with this order?</TextLink>
        <TextLink href="/returns">Return policy</TextLink>
      </div>
    </StoreCard>
  );
}
