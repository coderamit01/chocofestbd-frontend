import { AccessDenied } from "@/components/shared/access-denied";
import { LoadError } from "@/components/shared/load-error";
import { ORDER_ROLES } from "@/config/orders";
import { getCurrentUser } from "@/lib/current-user";
import { loadOrdersPage } from "@/lib/order-page-data";
import { parseOrdersQuery } from "@/lib/order-query";
import { OrdersManager } from "./orders-manager";

export async function OrdersOverview({ params }: { params: Record<string, string | string[] | undefined> }) {
  const currentUser = await getCurrentUser();

  if (!currentUser?.role || !ORDER_ROLES.includes(currentUser.role)) {
    return <AccessDenied message="Orders are only for the order team." />;
  }

  const query = parseOrdersQuery(params);
  const { data, error } = await loadOrdersPage(query);

  if (!data) return <LoadError title="Couldn’t load orders" message={error} />;

  return (
    <OrdersManager summary={data.summary} orders={data.orders} meta={data.meta} counts={data.counts} filterOptions={data.filters} query={query} />
  );
}
