/* eslint-disable @next/next/no-img-element */
"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { regenerateSitemapAction } from "@/actions/setting.actions";
import { Icon } from "@/components/shared/icon";
import { ToggleSwitch } from "@/components/shared/toggle-switch";
import { Button } from "@/components/ui/button";
import { SEO_DESCRIPTION_LIMIT, SEO_TITLE_LIMIT, SEO_TEMPLATE_EXAMPLE, STORE_HOST } from "@/config/settings";
import { copyWithToast } from "@/lib/clipboard";
import { formStyles } from "@/lib/form-styles";
import { sitemapUpdatedLabel } from "@/lib/settings";
import { cn } from "@/lib/utils";
import type { SeoHealthItem } from "@/types/seo-health";
import type { SettingImages, SitemapInfo } from "@/types/setting";
import { ImageDrop } from "./image-drop";
import { SeoHealth } from "./seo-health";
import { SettingsCallout, SettingsField, SettingsMethodHeader, SettingsPanel, SettingsSectionHeader, SettingsTile } from "./settings-field";
import type { ImageUploadHandler, SectionProps } from "./settings-types";

type SeoSectionProps = SectionProps<"seo"> & {
  images: SettingImages["seo"];
  favicon: string | null;
  sitemap: SitemapInfo | null;
  health: SeoHealthItem[] | null;
  storeName: string;
  tagline: string;
  uploading: boolean;
  onUpload: ImageUploadHandler;
  onOpenIntegrations: () => void;
};

const clip = (text: string, limit: number) => (text.length > limit ? `${text.slice(0, limit - 3)}…` : text);

const SITEMAP_URL = `https://${STORE_HOST}/sitemap.xml`;

export function SeoSection({
  value,
  onChange,
  errorFor,
  images,
  favicon,
  sitemap: initialSitemap,
  health,
  storeName,
  tagline,
  uploading,
  onUpload,
  onOpenIntegrations,
}: SeoSectionProps) {
  const brand = storeName.replace(/\s*BD$/i, "");
  const [sitemap, setSitemap] = useState(initialSitemap);
  const [regenerating, startRegenerating] = useTransition();
  const templateError = value.titleTemplate && !value.titleTemplate.includes("%s") ? "Add %s where the page name goes" : errorFor("seo.titleTemplate");

  const regenerate = () =>
    startRegenerating(async () => {
      const result = await regenerateSitemapAction();
      if (!result) {
        toast.error("Couldn’t regenerate the sitemap", { description: "Please try again." });
        return;
      }
      setSitemap(result);
      toast.success("Sitemap regenerated", { description: `${result.count.toLocaleString("en-IN")} URLs` });
    });

  return (
    <div className="flex flex-col gap-6">
      <SettingsSectionHeader title="SEO" description="Defaults for pages without their own SEO fields, indexing and robots.txt." />

      <div aria-label="Google result preview" className="flex flex-col gap-1.5 rounded-xl bg-surface-2 p-5 font-[Arial,sans-serif]">
        <span className="eyebrow mb-1.5 font-sans">Google preview · home page</span>
        <span className="flex items-center gap-2 text-xs text-[#202124]">
          {favicon ? (
            <img src={favicon} alt="" className="size-7 flex-none rounded-full object-cover" />
          ) : (
            <span className="flex size-7 flex-none items-center justify-center rounded-full bg-brand font-heading text-[10px] leading-none font-bold text-white">CF</span>
          )}
          <span className="flex flex-col">
            <span>{storeName}</span>
            <span className="text-[#4d5156]">https://{STORE_HOST}</span>
          </span>
        </span>
        <span className="mt-1 text-xl leading-[1.3] text-[#1a0dab]">{clip(value.metaTitle, SEO_TITLE_LIMIT)}</span>
        <span className="text-sm leading-[1.55] text-[#4d5156]">{clip(value.metaDescription, SEO_DESCRIPTION_LIMIT)}</span>
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-5">
        <SettingsField
          label="Default meta title"
          htmlFor="s1"
          counter={`${value.metaTitle.length}/${SEO_TITLE_LIMIT}`}
          counterInvalid={value.metaTitle.length > SEO_TITLE_LIMIT}
          error={errorFor("seo.metaTitle")}
        >
          <input
            id="s1"
            value={value.metaTitle}
            aria-invalid={!!errorFor("seo.metaTitle") || undefined}
            onChange={(event) => onChange({ metaTitle: event.target.value })}
            className={formStyles.input}
          />
        </SettingsField>
        <SettingsField
          label="Title template"
          htmlFor="s0"
          error={templateError}
          hint={`%s = page name → “${value.titleTemplate.replace("%s", SEO_TEMPLATE_EXAMPLE)}”`}
        >
          <input
            id="s0"
            value={value.titleTemplate}
            aria-invalid={!!templateError || undefined}
            onChange={(event) => onChange({ titleTemplate: event.target.value })}
            className={cn(formStyles.input, "font-mono")}
          />
        </SettingsField>
      </div>

      <SettingsField
        label="Default meta description"
        htmlFor="s2"
        counter={`${value.metaDescription.length}/${SEO_DESCRIPTION_LIMIT}`}
        counterInvalid={value.metaDescription.length > SEO_DESCRIPTION_LIMIT}
        error={errorFor("seo.metaDescription")}
      >
        <textarea
          id="s2"
          value={value.metaDescription}
          aria-invalid={!!errorFor("seo.metaDescription") || undefined}
          onChange={(event) => onChange({ metaDescription: event.target.value })}
          className={cn(formStyles.textarea, "min-h-20")}
        />
      </SettingsField>

      <SettingsField label="Social share image (Open Graph)" hint="Shown when a link is shared on Facebook, WhatsApp or Messenger.">
        <ImageDrop
          ariaLabel="Replace share image"
          disabled={uploading}
          onFile={(file) => onUpload("seo", "ogImage", file)}
          className="relative h-50 flex-row flex-wrap items-center justify-between gap-4 rounded-xl border-0 bg-choco p-8 text-left text-white hover:border-0 hover:bg-choco-2"
        >
          {images.ogImage ? (
            <img src={images.ogImage} alt="" className="absolute inset-0 size-full object-cover" />
          ) : (
            <span className="flex flex-col gap-2">
              <span className="font-heading text-[30px] leading-[1.1] font-bold">
                {brand} <span className="text-[#ff9a66]">BD</span>
              </span>
              <span className="font-normal text-[#e8d6cc]">{tagline}</span>
            </span>
          )}
          <span className="relative ml-auto inline-flex h-6.5 items-center gap-1.5 self-center rounded-[7px] bg-white/15 px-2.5 text-[12.5px] leading-none font-medium text-white">
            <Icon name="upload" size={13} strokeWidth={1.8} />
            {uploading ? "Uploading…" : "Replace · 1200 × 630"}
          </span>
        </ImageDrop>
      </SettingsField>

      <SettingsPanel>
        <SettingsMethodHeader
          badge={<SettingsTile icon="globe" tone="mint" />}
          title="Search engine indexing"
          subtitle={value.allowIndexing ? "Google can find and list the store" : "Hidden from search results"}
        >
          <ToggleSwitch ariaLabel="Allow indexing" checked={value.allowIndexing} onChange={(allowIndexing) => onChange({ allowIndexing })} />
        </SettingsMethodHeader>
        {value.allowIndexing ? (
          <div className="flex flex-wrap items-center gap-2.5 rounded-[12px] bg-surface px-3.5 py-3">
            <span className="min-w-0 flex-1 truncate font-mono text-[13px] text-ink">{SITEMAP_URL}</span>
            {sitemap && (
              <span className="text-xs text-ink-3">
                {sitemap.count.toLocaleString("en-IN")} URLs · {sitemapUpdatedLabel(sitemap.generatedAt)}
              </span>
            )}
            <Button variant="ghost" size="sm" onClick={() => copyWithToast(SITEMAP_URL, "Copied", `${STORE_HOST}/sitemap.xml`)}>
              <Icon name="copy" size={14} strokeWidth={1.8} />
              Copy
            </Button>
            <Button variant="outline" size="sm" onClick={regenerate} aria-busy={regenerating || undefined}>
              <Icon name="refresh" size={14} strokeWidth={1.8} className={cn(regenerating && "animate-spin")} />
              {regenerating ? "Regenerating…" : "Regenerate"}
            </Button>
          </div>
        ) : (
          <SettingsCallout tone="danger">The store is hidden from Google. Turn this back on before launch.</SettingsCallout>
        )}
      </SettingsPanel>

      {health && <SeoHealth items={health} />}

      <div className="flex flex-wrap items-center gap-3 rounded-[14px] bg-surface px-4 py-3.5 shadow-[inset_0_0_0_1px_var(--line)]">
        <SettingsTile icon="sliders" tone="sky" />
        <span className="flex min-w-50 flex-1 flex-col gap-0.5">
          <span className="text-sm font-medium text-ink">Google Analytics, Search Console &amp; Meta Pixel</span>
          <span className="text-xs text-ink-3">Tracking IDs and verification are managed in one place.</span>
        </span>
        <Button variant="soft" size="sm" onClick={onOpenIntegrations}>
          Open Integrations
          <Icon name="arrowRight" size={15} strokeWidth={1.8} />
        </Button>
      </div>

      <SettingsField
        label="robots.txt"
        htmlFor="rb"
        hint="Advanced. Admin, account and checkout pages are always blocked, and the sitemap line is always added."
        error={errorFor("seo.robotsTxt")}
      >
        <textarea
          id="rb"
          value={value.robotsTxt}
          aria-invalid={!!errorFor("seo.robotsTxt") || undefined}
          onChange={(event) => onChange({ robotsTxt: event.target.value })}
          className={cn(formStyles.textarea, "min-h-35 font-mono text-[13px] leading-[1.6]")}
        />
      </SettingsField>
    </div>
  );
}
