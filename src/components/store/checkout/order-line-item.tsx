import { ProductThumb } from "@/components/store/ui/product-thumb";
import { formatTaka } from "@/lib/utils";

type OrderLineItemProps = {
  image: string;
  name: string;
  quantity: number;
  total: number;
  note?: string | null;
};

export function OrderLineItem({ image, name, quantity, total, note }: OrderLineItemProps) {
  return (
    <div className="flex items-center gap-3 border-b border-dashed border-[#ebe3dd] pb-3 last:border-b-0 last:pb-0">
      <span className="relative">
        <ProductThumb src={image} alt={name} className="border border-[#ebe3dd] bg-white" />
        <b className="absolute -top-1.5 -right-1.5 box-border h-5 min-w-5 rounded-full bg-choco px-[5px] text-center font-sans text-[11px] leading-5 font-semibold text-white">
          {quantity}
        </b>
      </span>
      {note ? (
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="line-clamp-2 text-[13.5px] leading-[1.3] font-medium">{name}</span>
          <small className="text-xs font-medium text-brand-text">{note}</small>
        </span>
      ) : (
        <span className="line-clamp-2 flex-1 text-[13.5px] leading-[1.3] font-medium">{name}</span>
      )}
      <b className="font-sans text-sm leading-none font-semibold whitespace-nowrap">{formatTaka(total)}</b>
    </div>
  );
}
