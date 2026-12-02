import { StatusPill } from "@/components/store/account/status-pill";
import { ParcelTracking } from "@/components/store/shared/parcel-tracking";
import { StoreCard } from "@/components/store/ui/store-card";
import { ORDER_PILL_TONES } from "@/config/store-account";
import { orderStatusMeta } from "@/lib/store-account";
import type { TrackedOrder } from "@/types/store-order";
import { TrackItemsCard } from "./track-items-card";
import { TrackProgress } from "./track-progress";
import { TrackUpdates } from "./track-updates";

export function TrackResult({ order }: { order: TrackedOrder }) {
  const status = orderStatusMeta(order.status);

  return (
    <section aria-label={`Order ${order.number} status`} className="flex min-w-0 flex-col gap-4">
      <StoreCard>
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div>
            <span className="text-[12.5px] text-[#8a7f79]">
              Order {order.number} · {order.placed}
            </span>
            <h2 className="my-1 font-heading text-[26px] leading-[1.15] font-bold text-ink max-[900px]:text-[21px]">
              {order.headline}
            </h2>
          </div>
          <StatusPill tone={ORDER_PILL_TONES[status.tone]}>{status.label}</StatusPill>
        </div>
        <TrackProgress stages={order.stages} />
        {order.parcel && <ParcelTracking parcel={order.parcel} className="mt-4" />}
      </StoreCard>
      <div className="grid grid-cols-2 gap-4 max-[900px]:grid-cols-1">
        <TrackUpdates updates={order.updates} />
        <TrackItemsCard title={order.itemsSummary} items={order.items} />
      </div>
    </section>
  );
}
