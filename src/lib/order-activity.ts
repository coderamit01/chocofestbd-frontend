import type { IconName } from "@/components/shared/icon";
import { COURIER_NAMES } from "@/config/couriers";
import { ORDER_TIMELINE_STEPS } from "@/config/orders";
import { STATUS_BADGES } from "@/config/status-badges";
import { dhakaClock, dhakaDayMonth } from "@/lib/dhaka-time";
import { formatTaka } from "@/lib/utils";
import type { OrderDetail, OrderHistoryEntry } from "@/types/order";

export type ProgressStep = {
  label: string;
  icon: IconName;
  when: string;
  state: "current" | "done" | "todo";
};

export type ActivityItem = {
  id: string;
  label: string;
  note: string;
  by: string;
  createdAt: string;
  icon: IconName;
  bad: boolean;
};

export const BOOKED_NOTE = /^Sent to (Pathao|Steadfast) \((.+)\)$/;
export const RETURN_REQUESTED_NOTE = "Return requested on Steadfast";

const COURIER_NOTE = /^(Pathao|Steadfast): /;

export const isHalted = (order: OrderDetail) => order.status === "CANCELLED" || order.status === "RETURNED";

export const progressIndex = (order: OrderDetail) => ORDER_TIMELINE_STEPS.findIndex((step) => step.status === order.status);

export const bookedBy = (order: OrderDetail) => order.statusHistory.findLast((entry) => BOOKED_NOTE.test(entry.note ?? ""))?.changedBy?.name ?? null;

export const returnRequested = (order: OrderDetail) => order.statusHistory.some((entry) => entry.note?.startsWith(RETURN_REQUESTED_NOTE));

export function progressSteps(order: OrderDetail): ProgressStep[] {
  const halted = isHalted(order);
  const currentIndex = progressIndex(order);

  return ORDER_TIMELINE_STEPS.map((step, index) => {
    const recorded = order.statusHistory.find((item) => item.status === step.status);
    const entry = halted || index <= currentIndex ? recorded : undefined;
    const current = step.status === order.status && !halted;
    const reached = Boolean(entry) || index < currentIndex;

    return {
      label: STATUS_BADGES.order[step.status].label,
      icon: step.icon,
      when: entry ? `${dhakaDayMonth(entry.createdAt)} · ${dhakaClock(entry.createdAt)}` : "—",
      state: current ? "current" : reached ? "done" : "todo",
    };
  });
}

const authorOf = (entry: OrderHistoryEntry, index: number) => {
  if (entry.changedBy) return entry.changedBy.role === "CUSTOMER" ? "Customer" : entry.changedBy.name;
  return entry.note?.match(COURIER_NOTE)?.[1] ?? (index === 0 ? "Customer" : "System");
};

function describe(entry: OrderHistoryEntry, order: OrderDetail): Pick<ActivityItem, "label" | "note" | "icon" | "bad"> {
  const note = entry.note ?? "";
  const booking = note.match(BOOKED_NOTE);

  if (booking) {
    return {
      label: `Booked on ${booking[1]}`,
      note: `Consignment ${booking[2]} · COD ${formatTaka(order.courierCodAmount ?? 0)}`,
      icon: "truck",
      bad: false,
    };
  }
  if (note.startsWith(RETURN_REQUESTED_NOTE)) {
    return { label: "Return requested", note: "Steadfast will bring the parcel back", icon: "truck", bad: false };
  }
  if (note.startsWith("Payment rejected")) return { label: "Payment rejected", note, icon: "payments", bad: true };
  if (note.startsWith("Payment marked")) return { label: "Payment updated", note, icon: "payments", bad: false };
  if (note.startsWith("Refund ")) return { label: "Refund recorded", note, icon: "cash", bad: false };

  const bad = entry.status === "CANCELLED" || entry.status === "RETURNED";
  const step = ORDER_TIMELINE_STEPS.find((item) => item.status === entry.status);

  return {
    label: STATUS_BADGES.order[entry.status].label,
    note: note || step?.description || "",
    icon: bad ? "xcircle" : (step?.icon ?? "check"),
    bad,
  };
}

export function orderActivity(order: OrderDetail): ActivityItem[] {
  const history: ActivityItem[] = order.statusHistory.map((entry, index) => ({
    id: entry.id,
    createdAt: entry.createdAt,
    by: authorOf(entry, index),
    ...describe(entry, order),
  }));

  const recorded = new Set(order.statusHistory.map((entry) => entry.note));
  const updates: ActivityItem[] = order.courierEvents
    .filter((event) => !event.message?.startsWith("Sent to ") && !recorded.has(`${COURIER_NAMES[event.courier]}: ${event.status}`))
    .map((event) => ({
      id: event.id,
      label: event.status,
      note: event.message ?? `${COURIER_NAMES[event.courier]} status update`,
      by: COURIER_NAMES[event.courier],
      createdAt: event.createdAt,
      icon: "truck",
      bad: false,
    }));

  return [...history, ...updates].reverse().sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}
