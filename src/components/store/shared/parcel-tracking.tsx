import { Icon } from "@/components/shared/icon";
import { cn } from "@/lib/utils";
import type { CustomerParcel } from "@/types/store-order";

type ParcelTrackingProps = { parcel: CustomerParcel; className?: string };

/** Courier name, parcel status and a link to the courier’s own tracking page */
export function ParcelTracking({ parcel, className }: ParcelTrackingProps) {
  return (
    <div className={cn("flex flex-wrap items-center gap-3 rounded-[12px] bg-[#f6f1ed] px-4 py-3", className)}>
      <span className="flex size-9 flex-none items-center justify-center rounded-[10px] bg-white text-brand">
        <Icon name="truck" size={18} strokeWidth={1.8} />
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="text-[13.5px] font-medium text-ink">
          With {parcel.courierName}
          {parcel.status && <span className="text-[#8a7f79]"> · {parcel.status}</span>}
        </span>
        {parcel.consignmentId && <span className="text-xs text-[#8a7f79]">Parcel ID {parcel.consignmentId}</span>}
      </span>
      {parcel.trackingUrl && (
        <a
          href={parcel.trackingUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-9 items-center gap-1.5 rounded-[10px] bg-white px-3.5 text-[13px] font-semibold text-brand-text no-underline hover:text-brand"
        >
          Track parcel
          <Icon name="external" size={14} strokeWidth={1.8} />
        </a>
      )}
    </div>
  );
}
