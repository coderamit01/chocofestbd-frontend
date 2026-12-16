import { ORDER_SOURCES } from "@/config/new-order";
import type { NewOrder } from "@/hooks/use-new-order";
import { formStyles } from "@/lib/form-styles";
import { cn } from "@/lib/utils";

const IDLE_COLOR = "#8a7f79";

export function OrderSourcePicker({ order: { form, errors, update } }: { order: NewOrder }) {
  const isOther = form.source === "other";

  return (
    <div className="flex flex-col gap-2">
      <span id="order-source" className={formStyles.label}>
        Order source<span className={formStyles.required}>*</span>
      </span>
      <div role="radiogroup" aria-labelledby="order-source" className="flex flex-wrap gap-2">
        {ORDER_SOURCES.map(({ value, label, color, path, strokeWidth }) => {
          const checked = form.source === value;
          const iconColor = checked ? color : IDLE_COLOR;
          return (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={checked}
              onClick={() => update({ source: value })}
              className={cn(
                "inline-flex h-10 cursor-pointer items-center gap-2 rounded-[20px] border pr-4 pl-3.5 text-sm leading-none font-medium transition-colors duration-150 outline-none focus-visible:shadow-focus",
                checked ? "border-brand bg-[#fff5ef] text-ink" : "border-[#e6dcd4] bg-white text-ink-2 hover:border-[#cdbfb6] hover:text-ink"
              )}
            >
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                aria-hidden="true"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={strokeWidth}
                fill={strokeWidth ? "none" : iconColor}
                stroke={strokeWidth ? iconColor : "none"}
              >
                <path d={path} />
              </svg>
              {label}
            </button>
          );
        })}
      </div>
      {isOther && (
        <input
          aria-label="Other source"
          aria-invalid={errors.source || undefined}
          maxLength={60}
          placeholder="Where did this order come from? e.g. TikTok, referral, event"
          value={form.sourceOther}
          onChange={(event) => update({ sourceOther: event.target.value })}
          className={formStyles.input}
        />
      )}
      {errors.source && <span className={formStyles.error}>{isOther ? "Say where this order came from." : "Choose where this order came from."}</span>}
    </div>
  );
}
