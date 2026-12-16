import Link from "next/link";
import { Icon } from "@/components/shared/icon";
import { Button, buttonVariants } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { invoicePath, orderPath } from "@/config/orders";
import { cn } from "@/lib/utils";
import type { CreatedOrder } from "@/types/new-order";
import { orderCreateStyles as styles } from "./order-create-styles";

export function OrderCreatedDialog({ created, onClose }: { created: CreatedOrder | null; onClose: () => void }) {
  return (
    <Dialog open={!!created} onOpenChange={(open) => !open && onClose()}>
      {created && (
        <DialogContent>
          <DialogHeader>
            <div>
              <DialogTitle>Order #{created.orderNumber} created</DialogTitle>
              <DialogDescription className="mt-1.5">{created.summary}</DialogDescription>
            </div>
          </DialogHeader>
          <div className="px-6 py-5">
            <div className={styles.customerBox}>
              <span className={cn(styles.avatar, "bg-success")}>
                <Icon name="check" size={20} strokeWidth={2.4} />
              </span>
              <span className="flex flex-col gap-0.5">
                <b className="font-semibold text-ink">{created.amount}</b>
                <span className="text-xs text-ink-3">{created.payment}</span>
              </span>
            </div>
          </div>
          <DialogFooter>
            <Link href={invoicePath(created.id)} className={cn(buttonVariants({ variant: "soft" }), "mr-auto")}>
              <Icon name="print" strokeWidth={1.8} className="size-4" />
              Print invoice
            </Link>
            <Button variant="outline" onClick={onClose}>
              Create another
            </Button>
            <Link href={orderPath(created.id)} className={buttonVariants()}>
              View order
            </Link>
          </DialogFooter>
        </DialogContent>
      )}
    </Dialog>
  );
}
