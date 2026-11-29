import type { ReactNode } from "react";
import { Icon, type IconName } from "@/components/shared/icon";
import { StoreButton } from "@/components/store/ui/store-button";
import { ORDER_SUCCESS_CONFETTI } from "@/config/store-checkout";

type OrderSuccessHeroProps = {
  firstName: string;
  orderNumber: string;
  eta: string;
  paymentLabel: string;
  total: string;
  paymentNote: string;
  onCopy: () => void;
  onInvoice: () => void;
};

function Fact({ icon, label, children, action }: { icon: IconName; label: string; children: ReactNode; action?: ReactNode }) {
  return (
    <div className="flex min-w-0 items-center gap-3 rounded-2xl border border-[#f1e9e2] bg-[#fbf8f5] px-4 py-3.5 text-left">
      <span className="flex size-10 flex-none items-center justify-center rounded-xl bg-[#fff1e8] text-brand">
        <Icon name={icon} size={18} strokeWidth={1.8} />
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-[3px]">
        <small className="text-xs text-[#8a7a72]">{label}</small>
        <b className="truncate font-sans text-[15px] leading-[1.25] font-semibold text-ink">{children}</b>
      </span>
      {action}
    </div>
  );
}

export function OrderSuccessHero({ firstName, orderNumber, eta, paymentLabel, total, paymentNote, onCopy, onInvoice }: OrderSuccessHeroProps) {
  return (
    <section className="relative flex flex-col items-center gap-2.5 overflow-hidden rounded-[28px] border border-[#f0ebe6] bg-white px-8 pt-11 pb-[34px] text-center max-[900px]:rounded-[22px] max-[900px]:px-[18px] max-[900px]:pt-8 max-[900px]:pb-6">
      {/* Confetti dots and a soft glow behind the check mark */}
      <span aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ backgroundImage: ORDER_SUCCESS_CONFETTI }} />

      <span
        aria-hidden="true"
        className="relative mb-1.5 flex size-[92px] items-center justify-center rounded-full bg-[#e7f6ec] transition-[scale,opacity] duration-500 ease-[cubic-bezier(0.2,0.9,0.3,1.3)] starting:scale-50 starting:opacity-0 motion-reduce:transition-none"
      >
        <span className="flex size-16 items-center justify-center rounded-full bg-[#1f8a4c] text-white shadow-[0_10px_24px_-8px_rgba(31,138,76,0.6)]">
          <Icon name="check" size={34} strokeWidth={2.4} />
        </span>
      </span>
      <span className="relative rounded-full bg-[#e7f6ec] px-3 py-1.5 font-sans text-xs leading-none font-semibold tracking-[0.06em] text-[#1f7a44] uppercase">
        Order confirmed
      </span>
      <h1 className="relative mt-1 mb-0 font-heading text-4xl leading-[1.15] font-bold text-ink max-[900px]:text-[27px]">
        Thank you, {firstName}!
      </h1>

      <div className="relative mt-4 grid w-full max-w-[820px] grid-cols-3 gap-3 max-[900px]:grid-cols-1">
        <Fact
          icon="orders"
          label="Order number"
          action={
            <button
              type="button"
              onClick={onCopy}
              aria-label="Copy order number"
              className="flex size-[34px] flex-none cursor-pointer items-center justify-center rounded-[10px] border border-[#e7ddd6] bg-white text-ink-2 hover:border-brand hover:text-brand focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand/35"
            >
              <Icon name="copy" size={16} strokeWidth={1.8} />
            </button>
          }
        >
          {orderNumber}
        </Fact>
        <Fact icon="truck" label="Estimated delivery">
          {eta}
        </Fact>
        <Fact icon="cash" label={paymentLabel}>
          {total} <em className="text-[12.5px] font-normal text-[#8a7a72] not-italic">{paymentNote}</em>
        </Fact>
      </div>

      <div className="relative mt-3.5 flex flex-wrap justify-center gap-2.5 max-[900px]:w-full max-[900px]:flex-col">
        <StoreButton href="/track-order" className="max-[900px]:w-full">
          Track order
          <Icon name="arrowRight" size={17} strokeWidth={1.8} />
        </StoreButton>
        <StoreButton variant="ghost" onClick={onInvoice} className="max-[900px]:w-full">
          <Icon name="print" size={17} strokeWidth={1.8} />
          View invoice
        </StoreButton>
        <StoreButton href="/" variant="ghost" className="max-[900px]:w-full">
          Continue shopping
        </StoreButton>
      </div>
    </section>
  );
}
