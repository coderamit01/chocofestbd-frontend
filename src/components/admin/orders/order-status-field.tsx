import { SearchSelect } from "@/components/shared/search-select";
import { CLOSED_STATUSES, ORDER_STATUSES } from "@/config/orders";
import { STATUS_BADGES } from "@/config/status-badges";
import { formStyles } from "@/lib/form-styles";
import type { OrderStatus } from "@/types/status";

type OrderStatusFieldProps = {
  value: OrderStatus | "";
  onChange: (status: OrderStatus) => void;
  current?: OrderStatus;
  invalid?: boolean;
};

export function OrderStatusField({ value, onChange, current, invalid }: OrderStatusFieldProps) {
  const closed = current !== undefined && CLOSED_STATUSES.includes(current);
  const closing = value !== "" && CLOSED_STATUSES.includes(value);
  const options = ORDER_STATUSES.map((status) => ({
    value: status,
    label: STATUS_BADGES.order[status].label,
    ...(status === current && { note: "Current", disabled: true }),
  }));

  return (
    <div className={formStyles.field}>
      <label className={formStyles.label} htmlFor="order-status">
        New status<span className={formStyles.required}>*</span>
      </label>
      <SearchSelect
        id="order-status"
        options={options}
        value={value}
        onChange={onChange}
        placeholder="Select status"
        searchPlaceholder="Search status"
        invalid={invalid}
        disabled={closed}
      />
      {invalid && <span className={formStyles.error}>Choose the status this order moves to.</span>}
      {closed && <span className={formStyles.hint}>Cancelled and returned orders are closed and can’t be changed.</span>}
      {closing && <span className={formStyles.hint}>Stock goes back on sale and the order is closed. This can’t be undone.</span>}
    </div>
  );
}
