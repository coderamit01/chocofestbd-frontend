"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import { deleteOrdersAction } from "@/actions/order.actions";
import { DangerDialog } from "@/components/shared/danger-dialog";

type DeleteTarget = { id: string; orderNumber: string };

type DeleteOrdersDialogProps = {
  targets: DeleteTarget[] | null;
  onClose: () => void;
  onDeleted: () => void;
};

export function DeleteOrdersDialog({ targets, onClose, onDeleted }: DeleteOrdersDialogProps) {
  const [isPending, startTransition] = useTransition();
  const count = targets?.length ?? 0;
  const title = count === 1 ? `Delete order #${targets?.[0].orderNumber}?` : `Delete ${count} orders?`;

  const confirm = () => {
    if (!targets) return;
    startTransition(async () => {
      const result = await deleteOrdersAction(targets.map((target) => target.id));
      if (!result.success || !result.data) {
        toast.error("Couldn’t delete", { description: result.message });
        return;
      }
      const { deleted, failed } = result.data;
      if (deleted) toast.success("Deleted permanently", { description: `${deleted} ${deleted === 1 ? "order" : "orders"}` });
      if (failed.length) toast.warning(`${failed.length} not deleted`, { description: failed[0].message });
      onDeleted();
    });
  };

  return (
    <DangerDialog
      open={count > 0}
      title={title}
      description="This can’t be undone. The order, its items and its history are removed for good. Stock and coupon use go back for orders that weren’t cancelled or returned."
      confirmLabel="Delete permanently"
      pendingLabel="Deleting…"
      isPending={isPending}
      onOpenChange={(open) => !open && onClose()}
      onConfirm={confirm}
    />
  );
}
