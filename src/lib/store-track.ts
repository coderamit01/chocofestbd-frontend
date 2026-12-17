import { toCustomerParcel } from "@/config/couriers";
import { BD_PHONE_PATTERN } from "@/config/store-account";
import { TRACK_HEADLINES, TRACK_STAGES, TRACK_UPDATE_TITLES } from "@/config/store-track";
import { methodLabel } from "@/lib/order-display";
import { isActiveOrder, toOrderItem } from "@/lib/store-account";
import { formatTaka } from "@/lib/utils";
import type { OrderStatus } from "@/types/status";
import type { ServerTrackedOrder, TrackedOrder, TrackStage, TrackUpdate } from "@/types/store-order";

const dateTimeFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  hour: "numeric",
  minute: "2-digit",
});

const formatDateTime = (value: string) => dateTimeFormatter.format(new Date(value));

export const normalizeOrderNumber = (value: string) => value.toUpperCase();

export const isTrackable = (orderNumber: string, phone: string) =>
  orderNumber.trim().length > 0 && BD_PHONE_PATTERN.test(phone);

const stageIndex = (status: OrderStatus) => TRACK_STAGES.findIndex((stage) => stage.statuses.includes(status));

const reachedStage = ({ status, statusHistory }: ServerTrackedOrder) => {
  const current = stageIndex(status);
  return current >= 0 ? current : Math.max(0, ...statusHistory.map((entry) => stageIndex(entry.status)));
};

const trackStages = (order: ServerTrackedOrder): TrackStage[] => {
  const reached = reachedStage(order);
  const live = isActiveOrder(order.status);

  return TRACK_STAGES.map((stage, index) => {
    const at =
      order.statusHistory.find((entry) => stage.statuses.includes(entry.status))?.createdAt ??
      (index === 0 ? order.createdAt : undefined);
    const state = index < reached || (index === reached && !live) ? "done" : index === reached ? "now" : "next";
    return { title: stage.title, icon: stage.icon, time: at && state !== "next" ? formatDateTime(at) : "", state };
  });
};

const trackUpdates = (order: ServerTrackedOrder): TrackUpdate[] =>
  [...order.statusHistory].reverse().map((entry, index) => {
    const time = formatDateTime(entry.createdAt);
    return {
      key: `${entry.status}-${entry.createdAt}`,
      title: TRACK_UPDATE_TITLES[entry.status],
      detail: entry.note ? `${time} · ${entry.note}` : time,
      state: index === 0 && isActiveOrder(order.status) ? "now" : "done",
    };
  });

/** phone: the number the customer looked the order up with (Pathao tracking needs it) */
export const toTrackedOrder = (order: ServerTrackedOrder, phone: string): TrackedOrder => ({
  parcel: toCustomerParcel(order, phone),
  number: order.orderNumber,
  placed: `placed ${formatDateTime(order.createdAt)}`,
  headline: TRACK_HEADLINES[order.status],
  status: order.status,
  stages: trackStages(order),
  updates: trackUpdates(order),
  items: order.items.map(toOrderItem),
  itemsSummary: `Items · ${formatTaka(order.total)} · ${methodLabel(order.paymentMethod)}`,
});
