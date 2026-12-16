import { Button } from "@/components/ui/button";
import type { NewOrder } from "@/hooks/use-new-order";
import { formStyles } from "@/lib/form-styles";
import { cleanPhone } from "@/lib/new-order";
import { isBangla } from "@/lib/order-display";
import type { CustomerInfo } from "@/lib/parse-customer-info";
import { cn } from "@/lib/utils";
import { DeliveryLocation } from "./delivery-location";
import { KnownCustomer } from "./known-customer";
import { orderCreateStyles as styles } from "./order-create-styles";
import { OrderField } from "./order-field";
import { OrderSection } from "./order-section";
import { OrderSourcePicker } from "./order-source-picker";
import { PasteCustomerInfo } from "./paste-customer-info";
import { ZonePicker } from "./zone-picker";

export function OrderCustomerSection({ order }: { order: NewOrder }) {
  const { form, errors, update, changeAddress, customer, applySavedAddress } = order;

  const fill = ({ name, phone, address }: CustomerInfo) => {
    const details = { ...(name && { name }), ...(phone && { phone }) };
    if (address) changeAddress(address, details);
    else update(details);
  };

  const phoneHint = form.phone.length === 11 ? "New customer — an account is created with this number." : "Existing customers are found by phone number.";

  return (
    <OrderSection
      title="Customer & delivery"
      className="gap-5"
      action={
        customer?.address && (
          <Button variant="ghost" size="sm" className="-my-1.5" onClick={applySavedAddress}>
            Use saved address
          </Button>
        )
      }
    >
      <OrderSourcePicker order={order} />
      <PasteCustomerInfo onFill={fill} />
      <div className={styles.twoColumns}>
        <OrderField label="Name" htmlFor="order-name" required error={errors.name && "Add the customer’s name."}>
          <input
            id="order-name"
            maxLength={100}
            aria-invalid={errors.name || undefined}
            value={form.name}
            onChange={(event) => update({ name: event.target.value })}
            className={cn(formStyles.input, isBangla(form.name) && "font-bengali")}
          />
        </OrderField>
        <OrderField
          label="Phone number"
          htmlFor="order-phone"
          required
          error={errors.phone && "Enter an 11-digit number starting with 01."}
          hint={!customer && phoneHint}
        >
          <input
            id="order-phone"
            inputMode="tel"
            placeholder="01XXXXXXXXX"
            aria-invalid={errors.phone || undefined}
            value={form.phone}
            onChange={(event) => update({ phone: cleanPhone(event.target.value) })}
            className={cn(formStyles.input, "tabular-nums")}
          />
        </OrderField>
      </div>
      {customer && <KnownCustomer customer={customer} phone={form.phone} />}
      <OrderField label="Full address" htmlFor="order-address" required error={errors.address && "Add the delivery address."}>
        <textarea
          id="order-address"
          maxLength={500}
          placeholder="House, road, area, district"
          aria-invalid={errors.address || undefined}
          value={form.address}
          onChange={(event) => changeAddress(event.target.value)}
          className={cn(formStyles.textarea, "min-h-16", isBangla(form.address) && "font-bengali")}
        />
      </OrderField>
      <DeliveryLocation order={order} />
      <ZonePicker order={order} />
    </OrderSection>
  );
}
