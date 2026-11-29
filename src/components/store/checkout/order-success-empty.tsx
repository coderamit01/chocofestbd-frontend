import { Icon } from "@/components/shared/icon";
import { StoreButton } from "@/components/store/ui/store-button";

export function OrderSuccessEmpty({ orderNumber }: { orderNumber: string | null }) {
  return (
    <div className="mx-auto flex max-w-[560px] flex-col items-center gap-2.5 px-5 pt-14 pb-5 text-center">
      <span className="flex size-[68px] items-center justify-center rounded-full bg-brand-50 text-brand">
        <Icon name="box" size={30} strokeWidth={1.8} />
      </span>
      <h1 className="mt-3 mb-0 font-heading text-[26px] leading-[1.2] font-bold text-ink">
        {orderNumber ? `Order ${orderNumber}` : "No recent order here"}
      </h1>
      <p className="mt-0 mb-2 text-ink-2">
        {orderNumber
          ? "We can’t show this order on this device. Track it with your order number and phone."
          : "Once you place an order, its confirmation will show up here."}
      </p>
      <div className="flex flex-wrap justify-center gap-2.5">
        <StoreButton href="/track-order">
          <Icon name="truck" size={17} strokeWidth={1.8} />
          Track order
        </StoreButton>
        <StoreButton href="/shop" variant="ghost">
          Continue shopping
        </StoreButton>
      </div>
    </div>
  );
}
