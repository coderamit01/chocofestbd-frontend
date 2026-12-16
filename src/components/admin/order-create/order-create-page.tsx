import { AccessDenied } from "@/components/shared/access-denied";
import { LoadError } from "@/components/shared/load-error";
import { ORDER_ROLES } from "@/config/orders";
import { getCurrentUser } from "@/lib/current-user";
import { loadOrderFormOptions } from "@/lib/order-page-data";
import { OrderCreateView } from "./order-create-view";

export async function OrderCreatePage() {
  const currentUser = await getCurrentUser();

  if (!currentUser?.role || !ORDER_ROLES.includes(currentUser.role)) {
    return <AccessDenied message="Orders are only for the order team." />;
  }

  const { data, error } = await loadOrderFormOptions();

  if (!data) return <LoadError title="Couldn’t open the order form" message={error ?? "Please refresh the page."} />;

  return <OrderCreateView options={data} />;
}
