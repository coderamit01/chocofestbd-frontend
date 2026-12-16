import type { NewOrder } from "@/hooks/use-new-order";
import { isOnlinePayment } from "@/lib/new-order";
import { methodLabel } from "@/lib/order-display";
import { cn, formatTaka } from "@/lib/utils";
import { OrderSection } from "./order-section";
import { PaymentDetails } from "./payment-details";
import { RadioDot } from "./radio-dot";

export function OrderPaymentSection({ order }: { order: NewOrder }) {
  const { options, form, totals, chooseMethod } = order;

  return (
    <OrderSection title="Payment">
      <div role="radiogroup" aria-label="Payment method" className="divide-y divide-[#e7e0da] overflow-hidden rounded-[10px] border border-[#ddd4cd]">
        {options.paymentMethods
          .filter((option) => option.enabled)
          .map(({ method, accountNumber }) => {
            const checked = method === form.method;
            return (
              <div key={method} className={checked ? "bg-[#faf8f6]" : "bg-white"}>
                <button
                  type="button"
                  role="radio"
                  aria-checked={checked}
                  onClick={() => chooseMethod(method)}
                  className="flex min-h-13 w-full cursor-pointer items-center gap-3 px-4 py-3 text-left outline-none focus-visible:shadow-[inset_0_0_0_2px_var(--brand)]"
                >
                  <RadioDot checked={checked} />
                  <span className={cn("flex-1 text-sm leading-[1.3] text-ink", checked ? "font-semibold" : "font-medium")}>{methodLabel(method)}</span>
                  <span className="text-[12.5px] text-[#8a7f79]">{method === "COD" ? "Rider collects" : "Paid now"}</span>
                </button>
                {checked && isOnlinePayment(form) && <PaymentDetails order={order} accountNumber={accountNumber} />}
              </div>
            );
          })}
      </div>
      {!isOnlinePayment(form) && (
        <p className="m-0 text-[12.5px] text-ink-3">
          Rider collects <b className="text-ink tabular-nums">{formatTaka(totals.due)}</b> in cash or by bKash QR.
        </p>
      )}
    </OrderSection>
  );
}
