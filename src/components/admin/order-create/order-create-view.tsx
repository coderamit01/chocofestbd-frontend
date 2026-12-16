"use client";

import { useSyncExternalStore } from "react";
import { Icon } from "@/components/shared/icon";
import { useNewOrder } from "@/hooks/use-new-order";
import { errorSummary } from "@/lib/new-order";
import type { OrderFormOptions } from "@/types/order";
import { OrderCreateHeader } from "./order-create-header";
import { OrderCreateSkeleton } from "./order-create-skeleton";
import { orderCreateStyles as styles } from "./order-create-styles";
import { OrderCreatedDialog } from "./order-created-dialog";
import { OrderCustomerSection } from "./order-customer-section";
import { OrderNotesSection } from "./order-notes-section";
import { OrderPaymentSection } from "./order-payment-section";
import { OrderProductsSection } from "./order-products-section";
import { OrderSummarySection } from "./order-summary-section";

const subscribe = () => () => {};

function OrderCreateForm({ options }: { options: OrderFormOptions }) {
  const order = useNewOrder(options);
  const problems = errorSummary(order.errors);

  return (
    <div className={styles.page}>
      <OrderCreateHeader order={order} />
      <div className={styles.columns}>
        <div className={styles.main}>
          {problems && (
            <div role="alert" className="flex gap-2.5 rounded-[12px] bg-danger-soft px-3.5 py-3 text-[13.5px] text-[#8f2318]">
              <Icon name="info" size={18} strokeWidth={1.8} className="flex-none" />
              <span>
                <b>Can’t create yet:</b> {problems}.
              </span>
            </div>
          )}
          <OrderCustomerSection key={order.created?.id} order={order} />
          <OrderProductsSection order={order} />
          <OrderNotesSection order={order} />
        </div>
        <aside className={styles.side}>
          <OrderPaymentSection order={order} />
          <OrderSummarySection order={order} />
        </aside>
      </div>
      <OrderCreatedDialog created={order.created} onClose={order.closeCreated} />
    </div>
  );
}

export function OrderCreateView({ options }: { options: OrderFormOptions }) {
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );

  return mounted ? <OrderCreateForm options={options} /> : <OrderCreateSkeleton />;
}
