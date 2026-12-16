"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/shared/icon";
import { plural } from "@/lib/order-display";
import { cn } from "@/lib/utils";
import { CourierClient } from "@/services/courier.client";
import type { CourierFraudCheck as FraudCheck } from "@/types/courier";

const toneOf = (rate: number) => {
  if (rate >= 80) return { box: "bg-[#eef8f1] text-[#17663a]", bar: "#1f8a4c" };
  if (rate >= 60) return { box: "bg-[#fff6e0] text-[#7a5500]", bar: "#e8a200" };
  return { box: "bg-danger-soft text-[#8f2318]", bar: "#c43425" };
};

const reportsText = (reports: number) => (reports ? plural(reports, "merchant report") : "No merchant reports");

export function CourierFraudCheck({ orderId }: { orderId: string }) {
  const [check, setCheck] = useState<FraudCheck | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    CourierClient.fraudCheck(orderId)
      .then(({ data }) => active && (data ? setCheck(data) : setFailed(true)))
      .catch(() => active && setFailed(true));
    return () => {
      active = false;
    };
  }, [orderId]);

  if (failed) return <p className="m-0 text-xs text-ink-3">Couldn’t load the Steadfast fraud check for this phone number.</p>;
  if (!check) return <span aria-busy="true" className="skel h-[86px] rounded-[12px]" />;

  const { successRate, delivered, returned, reports } = check;
  const tone = successRate === null ? null : toneOf(successRate);

  return (
    <div className={cn("flex flex-col gap-2 rounded-[12px] px-3.5 py-3", tone?.box ?? "bg-surface-2 text-ink-2")}>
      <div className="flex items-center justify-between gap-2">
        <span className="flex items-center gap-1.5 text-[13px] font-semibold">
          <Icon name="shield" size={15} strokeWidth={1.8} className="flex-none" />
          {successRate === null ? "No delivery history" : `${successRate}% delivery success`}
        </span>
        <span className="text-xs opacity-85">Steadfast fraud check</span>
      </div>
      {tone && (
        <div className="h-1.5 overflow-hidden rounded-[3px] bg-black/8">
          <span className="block h-full rounded-[3px]" style={{ width: `${successRate}%`, background: tone.bar }} />
        </div>
      )}
      {(delivered !== null || reports !== null) && (
        <div className="flex items-center justify-between gap-2 text-xs opacity-85">
          <span>{delivered !== null && `${delivered} delivered · ${returned ?? 0} returned`}</span>
          <span>{reports !== null && reportsText(reports)}</span>
        </div>
      )}
    </div>
  );
}
