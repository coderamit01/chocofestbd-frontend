import { Suspense } from "react";
import type { Metadata } from "next";
import { AccountHeading } from "@/components/store/account/account-heading";
import { AccountStats } from "@/components/store/account/account-stats";
import { OrdersView } from "@/components/store/account/orders-view";
import { ORDER_FILTERS } from "@/config/store-account";
import { accountStats } from "@/lib/store-account";
import { getAccountProfile, getMyOrders } from "@/services/store-account.service";

export const metadata: Metadata = {
  title: "My account | Chocofest BD",
};

async function AccountOrders() {
  const [orders, profile] = await Promise.all([getMyOrders(), getAccountProfile()]);

  return (
    <OrdersView
      orders={orders}
      filters={ORDER_FILTERS}
      stats={<AccountStats stats={accountStats(orders, profile?.points ?? null)} />}
    />
  );
}

export default function AccountOrdersPage() {
  return (
    <Suspense fallback={<AccountHeading title="My orders" />}>
      <AccountOrders />
    </Suspense>
  );
}
