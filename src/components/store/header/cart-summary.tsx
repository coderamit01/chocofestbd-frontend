import Link from "next/link";
import { Icon } from "@/components/shared/icon";
import { STORE_ROUTES } from "@/config/store-header";
import { formatTaka } from "@/lib/utils";
import type { CartSummaryTotals } from "@/lib/store-cart";
import type { CartZone } from "@/types/store-cart";
import { storeButtonClass } from "@/components/store/ui/store-button";

type CartSummaryProps = {
  zone: CartZone;
  summary: CartSummaryTotals;
  onNavigate: () => void;
};

export function CartSummary({ zone, summary, onNavigate }: CartSummaryProps) {
  const delivery = zone ? `Delivery ${formatTaka(zone.charge)} to ${zone.name}` : "Delivery";

  return (
    <div className="flex flex-col gap-2.5 border-t border-store-line bg-white px-5 py-[18px]">
      <div className="flex items-center justify-between">
        <span className="text-[12.5px] text-ink-3">Subtotal</span>
        <b className="font-heading text-xl leading-none font-bold">{formatTaka(summary.subtotal)}</b>
      </div>
      <span className="text-xs text-ink-3">
        {delivery} · calculated at checkout. Cash on delivery available.
      </span>
      <div className="mt-1 grid grid-cols-[1fr_1.3fr] gap-2.5">
        <Link href={STORE_ROUTES.cart} onClick={onNavigate} className={storeButtonClass({ variant: "ghost" })}>
          View cart
        </Link>
        <Link href={STORE_ROUTES.checkout} onClick={onNavigate} className={storeButtonClass()}>
          Checkout
          <Icon name="arrowRight" size={16} strokeWidth={1.8} />
        </Link>
      </div>
    </div>
  );
}
