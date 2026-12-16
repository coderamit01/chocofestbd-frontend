import { formatTaka } from "@/lib/utils";
import type { PathaoQuote } from "@/types/courier";

type CourierChargeSummaryProps = {
  isPathao: boolean;
  quote: PathaoQuote | null;
  cod: number | null;
};

const AMOUNT = "text-right font-semibold text-ink tabular-nums";

const codPercentage = (quote: PathaoQuote | null) => {
  if (!quote?.codPercentage) return null;
  return quote.codPercentage < 1 ? Math.round(quote.codPercentage * 10000) / 100 : quote.codPercentage;
};

export function CourierChargeSummary({ isPathao, quote, cod }: CourierChargeSummaryProps) {
  const percentage = codPercentage(quote);
  const price = quote?.price ?? null;

  return (
    <div className="grid grid-cols-[1fr_auto] gap-x-3 gap-y-1.5 rounded-[12px] bg-surface-2 px-3.5 py-3 text-[13.5px] text-ink-2">
      {isPathao ? (
        <>
          <span>
            Delivery fee
            <small className="block text-[11.5px] text-[#a3958e]">Pathao price plan</small>
          </span>
          <b className={AMOUNT}>{price === null ? "—" : formatTaka(price)}</b>
          {percentage !== null && (
            <>
              <span>COD charge ({percentage}%)</span>
              <b className={AMOUNT}>{formatTaka(((cod ?? 0) * percentage) / 100)}</b>
            </>
          )}
        </>
      ) : (
        <>
          <span>Delivery charge</span>
          <b className="text-right font-medium text-ink">From your Steadfast plan</b>
        </>
      )}
      <span>Rider collects</span>
      <b className={AMOUNT}>{cod === null ? "—" : formatTaka(cod)}</b>
    </div>
  );
}
