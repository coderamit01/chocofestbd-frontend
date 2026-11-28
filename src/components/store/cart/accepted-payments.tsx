import { cn } from "cn";
import { ACCEPTED_PAYMENT_LABELS, PAYMENT_STYLES } from "@/config/store-checkout";
import type { PaymentMethodId } from "@/types/store-checkout";

export function AcceptedPayments({ methods }: { methods: PaymentMethodId[] }) {
  if (!methods.length) return null;

  return (
    <div className="flex items-center justify-between gap-2 text-xs text-[#8a7f79]">
      <span>We accept</span>
      <span className="flex gap-1">
        {methods.map((method) => (
          <i
            key={method}
            className={cn(
              "inline-flex h-6 items-center justify-center rounded-[5px] border border-[#ece5df] bg-white px-1.5 font-sans text-[9.5px] leading-none font-bold not-italic",
              PAYMENT_STYLES[method].accepted,
            )}
          >
            {ACCEPTED_PAYMENT_LABELS[method]}
          </i>
        ))}
      </span>
    </div>
  );
}
