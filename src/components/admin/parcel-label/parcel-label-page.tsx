import { notFound } from "next/navigation";
import { AccessDenied } from "@/components/shared/access-denied";
import { LoadError } from "@/components/shared/load-error";
import { ORDER_ROLES } from "@/config/orders";
import { getCurrentUser } from "@/lib/current-user";
import { loadInvoices, loadOrderDetail } from "@/lib/order-page-data";
import { ParcelLabelSheet } from "./parcel-label-sheet";
import { ParcelLabelToolbar } from "./parcel-label-toolbar";

export async function ParcelLabelPage({ orderId }: { orderId: string }) {
  const currentUser = await getCurrentUser();

  if (!currentUser?.role || !ORDER_ROLES.includes(currentUser.role)) {
    return <AccessDenied message="Parcel labels are only for the order team." />;
  }

  const [detail, invoices] = await Promise.all([loadOrderDetail(orderId), loadInvoices([orderId])]);
  const order = detail.data;
  const invoice = invoices.data[0];

  if (detail.notFound || (order && !order.courier)) notFound();
  if (!order?.courier || !invoice) {
    return <LoadError title="Couldn’t load the label" message={detail.error ?? invoices.error ?? "Please refresh the page."} />;
  }

  return (
    <>
      <ParcelLabelToolbar orderId={orderId} />
      <div data-print-root className="overflow-x-auto pb-2">
        <ParcelLabelSheet order={order} courier={order.courier} store={invoice.store} />
      </div>
    </>
  );
}
