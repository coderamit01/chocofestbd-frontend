import { Badge } from "@/components/ui/badge";
import { COURIER_SENDABLE_STATUSES } from "@/config/couriers";
import { courierProgress } from "@/lib/courier-progress";
import type { OrderDetail } from "@/types/order";
import { DetailCard } from "../order-detail/detail-card";
import { CourierBookingForm } from "./courier-booking-form";
import { CourierParcel } from "./courier-parcel";

export function OrderCourierCard({ order, now }: { order: OrderDetail; now: number }) {
  if (order.courier) {
    const { label, variant } = courierProgress(order.courier, order.courierStatus);

    return (
      <DetailCard
        title="Courier"
        action={
          <Badge variant={variant} size="sm">
            {label}
          </Badge>
        }
      >
        <CourierParcel order={order} courier={order.courier} now={now} />
      </DetailCard>
    );
  }

  const canBook = order.status === "PENDING" || COURIER_SENDABLE_STATUSES.includes(order.status);

  return (
    <DetailCard title="Courier">
      {canBook ? <CourierBookingForm order={order} /> : <p className="m-0 text-sm text-ink-3">This order wasn’t sent through a courier.</p>}
    </DetailCard>
  );
}
