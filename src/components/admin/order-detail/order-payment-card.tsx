import { PaymentMethodChip } from "@/components/admin/orders/payment-method-chip";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { dhakaDayMonth, dhakaDayTime } from "@/lib/dhaka-time";
import { methodLabel, money, paymentDisplay } from "@/lib/order-display";
import { formatPhone, formatTaka } from "@/lib/utils";
import type { OrderDetail } from "@/types/order";
import { CopyButton } from "./copy-button";
import { DetailCard, KeyValues } from "./detail-card";

type OrderPaymentCardProps = {
  order: OrderDetail;
  canVerify: boolean;
  canRefund: boolean;
  onVerify: () => void;
  onRefund: () => void;
};

const verifiedText = ({ status, rejectReason, verifiedAt, verifiedBy }: OrderDetail["paymentVerification"]) => {
  if (status === "REJECTED") return `Rejected${rejectReason ? ` — ${rejectReason}` : ""}`;
  return verifiedAt ? `${verifiedBy ?? "Staff"} · ${dhakaDayTime(verifiedAt)}` : "Not yet";
};

const collectedText = (order: OrderDetail) => {
  if (order.paymentStatus === "UNPAID") return "Not yet";
  const delivered = order.statusHistory.find((entry) => entry.status === "DELIVERED");
  return delivered ? `On delivery · ${dhakaDayMonth(delivered.createdAt)}` : "Yes";
};

const cashRows = (order: OrderDetail) => [{ label: "Collected", value: collectedText(order) }];

const advanceRows = (order: OrderDetail) =>
  order.advanceAmount
    ? [
        { label: "Paid", value: formatTaka(order.advanceAmount), className: "font-semibold tabular-nums" },
        { label: "On delivery", value: formatTaka(money(order.total) - money(order.advanceAmount)), className: "font-semibold tabular-nums" },
      ]
    : [];

const transferRows = (order: OrderDetail) => [
  ...advanceRows(order),
  { label: "Sender", value: order.paymentSender ? formatPhone(order.paymentSender) : "—", className: "tabular-nums" },
  {
    label: "TrxID",
    value: order.paymentTransactionId ? (
      <>
        <span className="min-w-0 font-mono break-all">{order.paymentTransactionId}</span>
        <CopyButton value={order.paymentTransactionId} label="Copy transaction ID" />
      </>
    ) : (
      "—"
    ),
    className: "flex items-center gap-1.5",
  },
  { label: "Verified", value: verifiedText(order.paymentVerification) },
];

export function OrderPaymentCard({ order, canVerify, canRefund, onVerify, onRefund }: OrderPaymentCardProps) {
  const display = paymentDisplay(order);
  const cod = order.paymentMethod === "COD";

  return (
    <DetailCard title="Payment" action={<Badge variant={display.variant}>{display.short}</Badge>}>
      <KeyValues
        rows={[
          {
            label: "Method",
            value: (
              <>
                <PaymentMethodChip method={order.paymentMethod} />
                {cod && methodLabel("COD")}
              </>
            ),
            className: "flex flex-wrap items-center gap-2",
          },
          { label: "Amount", value: formatTaka(order.total), className: "font-semibold tabular-nums" },
          ...(cod ? cashRows(order) : transferRows(order)),
        ]}
      />
      {canVerify && (
        <Button variant="dark" className="mt-4.5 w-full" onClick={onVerify}>
          Verify payment
        </Button>
      )}
      {canRefund && (
        <Button variant="outline" className="mt-4.5 w-full" onClick={onRefund}>
          Issue refund
        </Button>
      )}
    </DetailCard>
  );
}
