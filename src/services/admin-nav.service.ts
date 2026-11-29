import { serverApiRequest } from "@/lib/server-api";
import type { NavCounts } from "@/config/admin-nav";
import type { OrderCounts } from "@/types/order";
import type { PaymentSummary } from "@/types/payment";

/** Sidebar badges: orders still waiting for confirmation and payments waiting for verification. */
export async function getAdminNavCounts(): Promise<NavCounts> {
  // Staff without access to these endpoints (e.g. riders) simply get no badge.
  const [orders, payments] = await Promise.all([
    serverApiRequest<OrderCounts>("/orders/admin/counts").catch(() => null),
    serverApiRequest<PaymentSummary>("/orders/admin/payments/summary").catch(() => null),
  ]);

  return {
    orders: orders?.data?.PENDING,
    payments: payments?.data?.awaiting,
  };
}
