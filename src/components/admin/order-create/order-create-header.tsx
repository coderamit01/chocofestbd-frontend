import Link from "next/link";
import { Icon } from "@/components/shared/icon";
import { Button } from "@/components/ui/button";
import { ORDERS_PATH } from "@/config/orders";
import type { NewOrder } from "@/hooks/use-new-order";
import { dhakaClock, dhakaDayKey, dhakaDayTime } from "@/lib/dhaka-time";
import { orderCreateStyles as styles } from "./order-create-styles";

const draftNote = (savedAt: number | null) => {
  if (!savedAt) return "Not saved yet";
  return `Draft saved ${dhakaDayKey(savedAt) === dhakaDayKey(new Date()) ? dhakaClock(savedAt) : dhakaDayTime(savedAt)}`;
};

export function OrderCreateHeader({ order }: { order: NewOrder }) {
  const { draftSavedAt, saveDraft, create, isCreating } = order;

  return (
    <div className={styles.header}>
      <div className="flex flex-col gap-2">
        <Link href={ORDERS_PATH} className="flex w-fit items-center gap-1.5 text-[12.5px] text-ink-3">
          <Icon name="arrowLeft" size={16} strokeWidth={1.8} />
          Back to orders
        </Link>
        <h2 className="font-heading text-[26px] leading-[1.2] font-semibold">New order</h2>
        <p className="text-[12.5px] text-ink-3">{draftNote(draftSavedAt)}</p>
      </div>
      <div className="flex items-center gap-2.5">
        <Button variant="outline" onClick={saveDraft} disabled={isCreating}>
          Save draft
        </Button>
        <Button onClick={create} aria-busy={isCreating}>
          <Icon name="check" strokeWidth={2.2} className="size-4" />
          Create order
        </Button>
      </div>
    </div>
  );
}
