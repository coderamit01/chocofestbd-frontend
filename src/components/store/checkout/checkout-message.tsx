import { Icon } from "@/components/shared/icon";
import { hasBengali } from "@/lib/bengali";
import { cn } from "@/lib/utils";

export function CheckoutMessage({ message, className }: { message: string; className?: string }) {
  if (!message) return null;

  return (
    <div
      role="note"
      className={cn("flex items-start gap-3 rounded-2xl border-[1.5px] border-dashed border-[#ffd0b5] bg-[#fffaf6] px-4 py-3.5", className)}
    >
      <span className="flex size-9 flex-none items-center justify-center rounded-[11px] bg-white text-brand shadow-[0_1px_3px_rgb(61_17_4/8%)]">
        <Icon name="chat" size={18} strokeWidth={1.8} />
      </span>
      <span className="flex min-w-0 flex-col gap-1 pt-0.5">
        <b className="text-[11.5px] leading-none font-semibold tracking-[0.06em] text-[#9a3412] uppercase">Please note</b>
        <p className={cn("m-0 text-[13.5px] leading-[1.55] wrap-break-word whitespace-pre-line text-ink-2", hasBengali(message) && "font-bengali")}>{message}</p>
      </span>
    </div>
  );
}
