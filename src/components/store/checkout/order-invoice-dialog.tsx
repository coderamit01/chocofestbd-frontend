"use client";

import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { Icon } from "@/components/shared/icon";
import { InvoiceSheet } from "@/components/shared/invoice/invoice-sheet";
import { useOverlay } from "@/components/store/header/use-overlay";
import { StoreButton } from "@/components/store/ui/store-button";
import { accountApi } from "@/services/store-account.client";
import type { OrderInvoice } from "@/types/order";

/** Width of the A4 sheet in CSS px; the preview shrinks it to fit smaller screens. */
const SHEET_WIDTH = 794;

type OrderInvoiceDialogProps = {
  orderNumber: string;
  phone: string;
  onClose: () => void;
};

type InvoiceState = { status: "loading" } | { status: "error"; message: string } | { status: "ready"; invoice: OrderInvoice; printedAt: number };

export function OrderInvoiceDialog({ orderNumber, phone, onClose }: OrderInvoiceDialogProps) {
  const titleId = useId();
  const closeRef = useOverlay<HTMLButtonElement>(true, onClose);
  const frameRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<InvoiceState>({ status: "loading" });
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    let active = true;
    accountApi
      .invoice({ orderNumber, phone })
      .then(({ data }) => {
        if (!active) return;
        setState(data ? { status: "ready", invoice: data, printedAt: Date.now() } : { status: "error", message: "Couldn’t load the invoice." });
      })
      .catch((error: unknown) =>
        active && setState({ status: "error", message: error instanceof Error ? error.message : "Couldn’t load the invoice." }),
      );
    return () => {
      active = false;
    };
  }, [orderNumber, phone]);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const observer = new ResizeObserver(([entry]) => setZoom(Math.min(1, entry.contentRect.width / SHEET_WIDTH)));
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-80 flex justify-center overflow-y-auto bg-[rgba(34,21,16,0.55)] px-4 py-6 transition-opacity duration-200 starting:opacity-0 max-[900px]:px-2.5 max-[900px]:py-3 print:static print:block print:bg-white print:p-0"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(event) => event.stopPropagation()}
        className="flex h-fit w-full max-w-[842px] flex-col gap-3 print:max-w-none"
      >
        <div className="flex items-center justify-between gap-3 rounded-2xl bg-white px-4 py-3 print:hidden">
          <span className="flex min-w-0 flex-col">
            <h2 id={titleId} className="m-0 font-heading text-[17px] leading-[1.2] font-bold text-ink">
              Invoice
            </h2>
            <small className="truncate text-xs text-[#8a7a72]">Order {orderNumber}</small>
          </span>
          <span className="flex items-center gap-2">
            <StoreButton size="sm" disabled={state.status !== "ready"} onClick={() => window.print()}>
              <Icon name="print" size={16} strokeWidth={1.8} />
              Print / Save PDF
            </StoreButton>
            <button
              ref={closeRef}
              type="button"
              aria-label="Close invoice"
              onClick={onClose}
              className="flex size-[38px] cursor-pointer items-center justify-center rounded-full border-0 bg-[#f6f3f0] text-[#3f3531]"
            >
              <Icon name="close" size={18} strokeWidth={1.8} />
            </button>
          </span>
        </div>

        <div ref={frameRef} className="w-full">
          {state.status === "ready" ? (
            <div data-print-root className="overflow-hidden rounded-xl [zoom:var(--invoice-zoom)] print:rounded-none print:[zoom:1]"
              style={{ "--invoice-zoom": zoom } as CSSProperties}>
              <InvoiceSheet invoice={state.invoice} printedAt={state.printedAt} page={1} pages={1} />
            </div>
          ) : (
            <div className="flex min-h-[320px] flex-col items-center justify-center gap-3 rounded-xl bg-white p-6 text-center text-sm text-ink-2">
              {state.status === "loading" ? (
                <>
                  <span className="size-8 animate-spin rounded-full border-[3px] border-[#f0e6df] border-t-brand" aria-hidden="true" />
                  Preparing your invoice…
                </>
              ) : (
                <>
                  <Icon name="alert" size={26} strokeWidth={1.8} className="text-danger" />
                  {state.message}
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
