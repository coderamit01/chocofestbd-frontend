import type { NewOrder } from "@/hooks/use-new-order";
import { formStyles } from "@/lib/form-styles";
import { cn } from "@/lib/utils";
import { orderCreateStyles as styles } from "./order-create-styles";
import { OrderField } from "./order-field";
import { OrderSection } from "./order-section";

export function OrderNotesSection({ order: { form, update } }: { order: NewOrder }) {
  return (
    <OrderSection title="Notes">
      <div className={styles.twoColumns}>
        <OrderField label="Customer note" htmlFor="order-customer-note" hint="Printed on the invoice and sent to the courier.">
          <textarea
            id="order-customer-note"
            maxLength={500}
            placeholder="e.g. gift wrap, deliver after 6 PM"
            value={form.customerNote}
            onChange={(event) => update({ customerNote: event.target.value })}
            className={cn(formStyles.textarea, "min-h-21")}
          />
        </OrderField>
        <OrderField label="Staff note" htmlFor="order-staff-note">
          <textarea
            id="order-staff-note"
            maxLength={1000}
            placeholder="Only staff can see this"
            value={form.staffNote}
            onChange={(event) => update({ staffNote: event.target.value })}
            className={cn(formStyles.textarea, "min-h-21")}
          />
        </OrderField>
      </div>
    </OrderSection>
  );
}
