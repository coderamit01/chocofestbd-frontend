"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { SEO_ISSUE_LABELS, SEO_ISSUES, SEO_ITEM_LABELS, SEO_ITEM_PATHS } from "@/config/seo-health";
import type { SeoHealthItem, SeoIssue } from "@/types/seo-health";
import { SettingsField, SettingsPanel } from "./settings-field";

const countOf = (items: SeoHealthItem[], issue: SeoIssue) => items.filter((item) => item.issues.includes(issue)).length;

export function SeoHealth({ items }: { items: SeoHealthItem[] }) {
  const filters = SEO_ISSUES.map((issue) => ({ ...issue, count: countOf(items, issue.value) })).filter(({ count }) => count > 0);
  const [selected, setSelected] = useState<SeoIssue | null>(null);
  const issue = filters.some(({ value }) => value === selected) ? selected : filters[0]?.value;
  const shown = items.filter((item) => issue && item.issues.includes(issue));

  return (
    <SettingsField
      label="SEO health"
      hint="When a meta description is missing or short, the store writes one from the name, price, weight and origin."
    >
      <SettingsPanel>
        {!filters.length && <p className="text-sm text-ink-2">Nothing to fix. Every product, category, brand and banner looks good.</p>}
        <div className="flex flex-wrap gap-2">
          {filters.map(({ value, label, count }) => (
            <Button
              key={value}
              variant={value === issue ? "soft" : "outline"}
              size="sm"
              aria-pressed={value === issue}
              onClick={() => setSelected(value)}
            >
              {label} ({count})
            </Button>
          ))}
        </div>
        {shown.length > 0 && (
          <ul className="flex max-h-80 flex-col divide-y divide-line overflow-y-auto">
            {shown.map((item) => (
              <li key={`${item.type}-${item.id}`}>
                <Link
                  href={SEO_ITEM_PATHS[item.type](item.id)}
                  prefetch={false}
                  className="flex flex-wrap items-center gap-x-3 gap-y-0.5 py-2.5 text-sm text-ink hover:text-brand-text"
                >
                  <span className="w-18 flex-none text-xs text-ink-3">{SEO_ITEM_LABELS[item.type]}</span>
                  <span className="min-w-0 flex-1 font-medium">{item.name}</span>
                  <span className="text-xs text-ink-3">{item.issues.map((code) => SEO_ISSUE_LABELS[code]).join(" · ")}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </SettingsPanel>
    </SettingsField>
  );
}
