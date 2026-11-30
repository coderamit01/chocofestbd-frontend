"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/shared/icon";
import { buttonVariants } from "@/components/ui/button";
import { copyWithToast } from "@/lib/clipboard";
import { cn } from "@/lib/utils";

export function CopyOrderNumber({ orderNumber }: { orderNumber: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1600);
    return () => clearTimeout(timer);
  }, [copied]);

  return (
    <button
      type="button"
      aria-label={`Copy order number ${orderNumber}`}
      title={copied ? "Copied" : "Copy"}
      onClick={() => {
        copyWithToast(orderNumber, "Copied", `${orderNumber} copied to clipboard`);
        setCopied(true);
      }}
      className={cn(
        buttonVariants({ variant: "square", size: "icon-xs" }),
        "size-6.5 rounded-[7px]",
        copied ? "text-[#1f8a4c] hover:text-[#1f8a4c]" : "text-ink-3",
      )}
    >
      {copied ? <Icon name="check" size={14} strokeWidth={2.6} /> : <Icon name="copy" size={14} strokeWidth={1.8} />}
    </button>
  );
}
