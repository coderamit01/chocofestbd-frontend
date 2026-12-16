"use client";

import { Icon } from "@/components/shared/icon";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { copyWithToast } from "@/lib/clipboard";
import { fullAddress, isBangla, money } from "@/lib/order-display";
import { cn, formatTaka } from "@/lib/utils";
import type { OrderDetail } from "@/types/order";
import { DetailCard, KeyValues } from "./detail-card";

export function OrderDeliveryCard({ order }: { order: OrderDetail }) {
  const charge = money(order.deliveryCharge) ? formatTaka(order.deliveryCharge) : "Free";
  const zone = [order.deliveryZoneName, charge, order.deliveryZone.estimatedDays].filter(Boolean).join(" · ");

  return (
    <DetailCard
      title="Delivery"
      action={
        <Button variant="ghost" size="sm" onClick={() => copyWithToast(fullAddress(order), "Address copied")}>
          <Icon name="copy" size={17} strokeWidth={1.8} />
          Copy
        </Button>
      }
    >
      <p className={cn("m-0 text-[15px] leading-[1.6] wrap-break-word text-ink", isBangla(order.address) && "font-bengali")}>{order.address}</p>
      <KeyValues
        className="mt-3"
        rows={[
          { label: "Area", value: [order.area, order.district].filter(Boolean).join(", ") },
          {
            label: "Zone",
            value: (
              <Badge variant="neutral" size="sm" className="h-auto min-h-[22px] max-w-full shrink py-1 leading-[1.2] whitespace-normal">
                {zone}
              </Badge>
            ),
          },
        ]}
      />
    </DetailCard>
  );
}
