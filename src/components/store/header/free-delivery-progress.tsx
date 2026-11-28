import { FREE_DELIVERY_THRESHOLD } from "@/config/store-header";
import { formatTaka } from "@/lib/utils";

export function FreeDeliveryProgress({ subtotal }: { subtotal: number }) {
  const unlocked = subtotal >= FREE_DELIVERY_THRESHOLD;
  const percent = Math.min(100, Math.round((subtotal / FREE_DELIVERY_THRESHOLD) * 100));

  return (
    <div className="flex flex-col gap-2 bg-store-cream px-5 py-3.5 text-[13px] text-store-free-text">
      <span>
        {unlocked
          ? "You’ve unlocked free delivery inside Dhaka"
          : `Add ${formatTaka(FREE_DELIVERY_THRESHOLD - subtotal)} more for free delivery in Dhaka`}
      </span>
      <div
        role="progressbar"
        aria-label="Free delivery progress"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        className="h-1.5 overflow-hidden rounded-[6px] bg-store-track"
      >
        <i
          style={{ width: `${percent}%` }}
          className="block h-full rounded-[6px] bg-linear-to-r from-brand-light to-brand transition-[width] duration-300"
        />
      </div>
    </div>
  );
}
