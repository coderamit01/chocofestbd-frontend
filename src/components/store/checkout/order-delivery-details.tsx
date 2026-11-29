import type { ReactNode } from "react";
import { Icon, type IconName } from "@/components/shared/icon";
import { StoreCard } from "@/components/store/ui/store-card";

export type DeliveryDetail = {
  icon: IconName;
  label: string;
  title: ReactNode;
  text?: ReactNode;
};

export function OrderDeliveryDetails({ details }: { details: DeliveryDetail[] }) {
  return (
    <StoreCard as="section">
      <h2 className="mt-0 mb-4 font-heading text-[19px] leading-[1.2] font-semibold text-ink">Delivery details</h2>
      <ul className="m-0 flex list-none flex-col gap-4 p-0">
        {details.map((detail) => (
          <li key={detail.label} className="flex gap-3">
            <span className="flex size-[38px] flex-none items-center justify-center rounded-xl bg-[#f8f3ef] text-choco">
              <Icon name={detail.icon} size={18} strokeWidth={1.8} />
            </span>
            <span className="flex min-w-0 flex-col gap-[3px] text-[13.5px] leading-[1.45] text-ink-2">
              <small className="text-xs text-[#8a7a72]">{detail.label}</small>
              <b className="font-sans text-[14.5px] leading-[1.3] font-semibold text-ink">{detail.title}</b>
              {detail.text && <span>{detail.text}</span>}
            </span>
          </li>
        ))}
      </ul>
    </StoreCard>
  );
}
