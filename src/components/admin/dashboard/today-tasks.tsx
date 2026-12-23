import Link from "next/link";
import { ORDERS_PATH, PAYMENTS_PATH } from "@/config/orders";
import type { DashboardOverview } from "@/types/dashboard";

type Task = { label: string; title: string; count: number; href: string };

const buildTasks = (tasks: DashboardOverview["tasks"], payments: number): Task[] => [
  {
    label: "New",
    title: "To confirm · Pending orders",
    count: tasks.toConfirm,
    href: `${ORDERS_PATH}?tab=pending`,
  },
  {
    label: "To pack",
    title: "To pack · Confirmed & processing",
    count: tasks.toPack,
    href: `${ORDERS_PATH}?tab=confirmed`,
  },
  {
    label: "For pickup",
    title: "Ready for pickup · Packed, waiting for the courier",
    count: tasks.forPickup,
    href: `${ORDERS_PATH}?tab=packed`,
  },
  {
    label: "Shipped",
    title: "In transit · With the courier",
    count: tasks.inTransit,
    href: `${ORDERS_PATH}?tab=shipped`,
  },
  {
    label: "Returned",
    title: "Returns to process · Returned in the last 7 days",
    count: tasks.returns,
    href: `${ORDERS_PATH}?tab=returned`,
  },
  {
    label: "Payments",
    title: "Payments to verify · bKash, Nagad, Rocket and bank",
    count: payments,
    href: PAYMENTS_PATH,
  },
];

export function TodayTasks({ tasks, payments }: { tasks: DashboardOverview["tasks"]; payments: number }) {
  return (
    <nav
      aria-label="Orders now"
      className="flex items-center gap-1 rounded-2xl bg-card py-2 pr-2 pl-6 max-[900px]:grid max-[900px]:grid-cols-3 max-[900px]:px-2.5 max-[900px]:pt-3.5 max-[900px]:pb-2.5"
    >
      <strong className="mr-4 flex-none font-heading text-[15px] leading-[1.2] font-semibold whitespace-nowrap text-ink max-[900px]:col-span-full max-[900px]:mx-1.5 max-[900px]:mb-1">
        Today Task
      </strong>
      {buildTasks(tasks, payments).map((task) => (
        <Link
          key={task.label}
          href={task.href}
          title={task.title}
          className="flex min-w-0 flex-1 items-baseline justify-center gap-2 rounded-[10px] px-2 py-[11px] text-sm leading-[1.2] whitespace-nowrap text-ink-3 transition-colors hover:bg-surface-2 hover:text-ink focus-visible:outline-3 focus-visible:-outline-offset-2 focus-visible:outline-brand/40 max-[900px]:flex-col max-[900px]:items-start max-[900px]:gap-1 max-[900px]:px-1.5 max-[900px]:py-2 max-[900px]:text-[13px]"
        >
          <b className="font-heading text-xl leading-none font-semibold text-ink tabular-nums">{task.count}</b>
          <span>{task.label}</span>
        </Link>
      ))}
    </nav>
  );
}
