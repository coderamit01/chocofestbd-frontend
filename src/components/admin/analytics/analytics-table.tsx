import type { ReactNode } from "react";
import { tableStyles } from "@/lib/table-styles";
import { cn } from "@/lib/utils";
import { CardHeading, analyticsCardClass } from "./analytics-card";

export type AnalyticsColumn<T> = { label: string; align?: "right"; render: (row: T) => ReactNode };

type AnalyticsTableProps<T> = {
  title: string;
  subtitle: string;
  columns: AnalyticsColumn<T>[];
  rows: T[];
  rowKey: (row: T) => string;
};

const compactCell = "px-3.5 py-[7px] text-[13px] first:pl-5 last:pr-5 max-[900px]:first:pl-3 max-[900px]:last:pr-3";

export function AnalyticsTable<T>({ title, subtitle, columns, rows, rowKey }: AnalyticsTableProps<T>) {
  return (
    <section className={cn(analyticsCardClass, "overflow-hidden")}>
      <CardHeading title={title} subtitle={subtitle} size="sm" className="px-5 pt-4 pb-2.5" />
      {rows.length ? (
        <div className={cn(tableStyles.wrapper, "px-2 pb-2")}>
          <table className={tableStyles.table}>
            <thead>
              <tr>
                {columns.map((column) => (
                  <th key={column.label} className={cn(tableStyles.head, "py-2 text-[11.5px]", column.align === "right" && "text-right")}>
                    {column.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className={tableStyles.body}>
              {rows.map((row) => (
                <tr key={rowKey(row)} className={tableStyles.row}>
                  {columns.map((column) => (
                    <td
                      key={column.label}
                      data-label={column.label}
                      className={cn(tableStyles.cell, compactCell, column.align === "right" && "text-right tabular-nums")}
                    >
                      {column.render(row)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="px-5 pb-5 text-[12.5px] text-ink-3">No data for this period yet.</p>
      )}
    </section>
  );
}

/** Bold name with a smaller grey line beside it, as in the Top pages and Campaigns tables */
export function NameWithNote({ name, note }: { name: string; note: string }) {
  return (
    <span className="flex min-w-0 items-baseline gap-2 max-[900px]:flex-col max-[900px]:items-end max-[900px]:gap-0.5">
      <b className="font-medium whitespace-nowrap text-ink">{name}</b>
      <span className="max-w-60 truncate text-xs text-[#a3958e]">{note}</span>
    </span>
  );
}
