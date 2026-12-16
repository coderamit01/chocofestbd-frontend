import { MAIN_PAYMENT_METHODS } from "@/config/new-order";
import type { NewOrder } from "@/hooks/use-new-order";
import { isPaidNow } from "@/lib/new-order";
import { methodLabel } from "@/lib/order-display";
import { cn, formatPhone, formatTaka } from "@/lib/utils";
import type { PaymentWay } from "@/types/new-order";
import type { OrderPaymentOption } from "@/types/order";
import { OrderSection } from "./order-section";
import { PaymentDetails } from "./payment-details";
import { RadioDot } from "./radio-dot";

const PAYMENT_WAYS: { value: PaymentWay; label: string }[] = [
  { value: "request", label: "Request payment" },
  { value: "paid", label: "Already paid" },
];

const methodNote = ({ method, enabled }: OrderPaymentOption) => {
  if (!enabled) return "Off in Settings";
  return method === "COD" ? "Rider collects" : "Online";
};

export function OrderPaymentSection({ order }: { order: NewOrder }) {
  const { options, form, totals, update } = order;
  const methods = options.paymentMethods.filter((option) => option.enabled || MAIN_PAYMENT_METHODS.includes(option.method));
  const account = options.paymentMethods.find((option) => option.method === form.method)?.accountNumber;
  const method = methodLabel(form.method);

  const chooseWay = (way: PaymentWay) => update(way === "paid" && form.method !== "BANK_TRANSFER" ? { way, sender: form.sender || form.phone } : { way });

  return (
    <OrderSection title="Payment">
      <div role="radiogroup" aria-label="Payment method" className="flex flex-col overflow-hidden rounded-[12px] border border-[#ece3dc]">
        {methods.map((option) => {
          const checked = option.method === form.method;
          return (
            <button
              key={option.method}
              type="button"
              role="radio"
              aria-checked={checked}
              disabled={!option.enabled}
              onClick={() => update({ method: option.method })}
              className={cn(
                "flex h-11.5 cursor-pointer items-center gap-3 border-t border-[#f1e9e3] px-3.5 text-left text-sm leading-none font-medium text-ink outline-none first:border-t-0 focus-visible:bg-[#fff8f3] disabled:cursor-not-allowed disabled:text-ink-4",
                checked ? "bg-[#fff8f3]" : "bg-white enabled:hover:bg-[#fcfaf8]"
              )}
            >
              <RadioDot checked={checked} />
              <span className="flex-1">{methodLabel(option.method)}</span>
              <small className="text-[12.5px] font-normal text-[#8a7f79]">{methodNote(option)}</small>
            </button>
          );
        })}
      </div>
      {form.method === "COD" ? (
        <p className="m-0 text-[12.5px] text-ink-3">
          Rider collects <b className="text-ink tabular-nums">{formatTaka(totals.due)}</b> in cash or by bKash QR.
        </p>
      ) : (
        <div className="flex flex-col gap-3 border-t border-[#f1e9e3] pt-1">
          <div role="radiogroup" aria-label="How is it paid" className="flex gap-5">
            {PAYMENT_WAYS.map(({ value, label }) => (
              <button
                key={value}
                type="button"
                role="radio"
                aria-checked={form.way === value}
                onClick={() => chooseWay(value)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-md py-1 text-[13.5px] leading-none font-medium text-ink outline-none focus-visible:shadow-focus"
              >
                <RadioDot checked={form.way === value} />
                {label}
              </button>
            ))}
          </div>
          {isPaidNow(form) ? (
            <PaymentDetails order={order} />
          ) : (
            <p className="m-0 text-[12.5px] text-ink-3">
              Ask {form.phone.length === 11 ? formatPhone(form.phone) : "the customer"} to send {formatTaka(totals.total)}{" "}
              {account ? `to your ${method} number ${account}` : `by ${method}`}. The order stays “Awaiting payment” until you verify it.
            </p>
          )}
        </div>
      )}
    </OrderSection>
  );
}
