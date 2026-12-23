import { Badge } from "@/components/ui/badge";
import { courierProgress } from "@/lib/courier-progress";
import type { CourierBookingData } from "@/types/courier";
import type { OrderDetail } from "@/types/order";
import { DetailCard } from "../order-detail/detail-card";
import { CourierBookingForm } from "./courier-booking-form";
import { CourierParcel } from "./courier-parcel";

type OrderCourierCardProps = { order: OrderDetail; now: number; booking: CourierBookingData | null };

export function OrderCourierCard({ order, now, booking }: OrderCourierCardProps) {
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

  return (
    <DetailCard title="Courier">
      {booking ? (
        <CourierBookingForm order={order} booking={booking} />
      ) : (
        <p className="m-0 text-sm text-ink-3">This order wasn’t sent through a courier.</p>
      )}
    </DetailCard>
  );
}
