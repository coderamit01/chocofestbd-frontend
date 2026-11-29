"use client";

import { useState } from "react";
import { Icon } from "@/components/shared/icon";
import { RichTextEditor } from "@/components/shared/rich-text-editor";
import { SegmentedControl } from "@/components/shared/segmented-control";
import { buttonVariants } from "@/components/ui/button";
import { LEGAL_PAGES, STORE_HOST } from "@/config/settings";
import { formStyles } from "@/lib/form-styles";
import { htmlToText } from "@/lib/markdown";
import type { LegalSettings } from "@/types/setting";
import { SettingsCallout, SettingsSectionHeader } from "./settings-field";
import type { SectionProps } from "./settings-types";

export function PagesSection({ value, onChange, errorFor }: SectionProps<"legal">) {
  const [page, setPage] = useState<keyof LegalSettings>("returnPolicy");
  const html = value[page] ?? "";
  const text = htmlToText(html);
  const pageLabel = LEGAL_PAGES.find((item) => item.key === page)?.label ?? "";
  const error = errorFor(`legal.${page}`);

  return (
    <div className="flex flex-col gap-5">
      <SettingsSectionHeader
        title="Pages & policies"
        description="Linked from the footer and from checkout."
        action={
          <a href={`https://${STORE_HOST}`} target="_blank" rel="noreferrer" className={buttonVariants({ variant: "outline", size: "sm" })}>
            <Icon name="eye" size={17} strokeWidth={1.8} />
            View on site
          </a>
        }
      />

      <SegmentedControl
        role="tablist"
        ariaLabel="Page"
        options={LEGAL_PAGES.map((item) => ({ value: item.key, label: htmlToText(value[item.key] ?? "") ? item.label : `${item.label} · empty` }))}
        value={page}
        onChange={setPage}
      />

      {/* key: each page gets its own editor, loaded with that page's content */}
      <RichTextEditor
        key={page}
        value={html}
        onChange={(next) => onChange({ [page]: next })}
        label={`${pageLabel} content`}
        minHeight={360}
        invalid={!!error}
      />
      {error && <p className={formStyles.error}>{error}</p>}
      {!text && <SettingsCallout tone="warning">This page is empty — the footer link is hidden until you add text.</SettingsCallout>}
    </div>
  );
}
