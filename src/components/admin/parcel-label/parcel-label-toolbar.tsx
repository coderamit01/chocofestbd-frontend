"use client";

import Link from "next/link";
import { Icon } from "@/components/shared/icon";
import { Button } from "@/components/ui/button";
import { orderPath } from "@/config/orders";

export function ParcelLabelToolbar({ orderId }: { orderId: string }) {
  return (
    <div className="mx-auto flex w-full max-w-[4in] flex-wrap items-center justify-between gap-3 print:hidden">
      <Link href={orderPath(orderId)} className="flex items-center gap-1.5 text-[12.5px] text-ink-3">
        <Icon name="arrowLeft" size={16} strokeWidth={1.8} />
        Back to order
      </Link>
      <Button onClick={() => window.print()}>
        <Icon name="print" size={18} strokeWidth={1.8} />
        Print label
      </Button>
    </div>
  );
}
