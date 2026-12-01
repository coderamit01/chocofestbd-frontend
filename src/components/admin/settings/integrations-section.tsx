"use client";

import Link from "next/link";
import { useRef, useState, useTransition, type ChangeEvent } from "react";
import { toast } from "sonner";
import { saveIntegrationsAction } from "@/actions/integration.actions";
import { Icon } from "@/components/shared/icon";
import { SegmentedControl } from "@/components/shared/segmented-control";
import { ToggleSwitch } from "@/components/shared/toggle-switch";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { REFRESH_OPTIONS } from "@/config/integrations";
import { apiErrorMessage } from "@/lib/api-client";
import { copyWithToast } from "@/lib/clipboard";
import { formStyles } from "@/lib/form-styles";
import { connectionChecks, connectionStatus, integrationFieldError, refreshLabel, type ConnectionStatus } from "@/lib/integrations";
import { cn } from "@/lib/utils";
import { IntegrationClient } from "@/services/integration.client";
import type { IntegrationFields, IntegrationSettings, RefreshMinutes } from "@/types/integration";
import { SettingsField, SettingsMethodHeader, SettingsPanel, SettingsTile } from "./settings-field";

type IntegrationsSectionProps = { initial: IntegrationSettings };

const inputClass = cn(formStyles.input, "bg-surface tabular-nums");

const toFields = (settings: IntegrationSettings): IntegrationFields => ({
  gaMeasurementId: settings.gaMeasurementId,
  gaPropertyId: settings.gaPropertyId,
  gscSite: settings.gscSite,
  gscVerification: settings.gscVerification,
  metaPixelId: settings.metaPixelId,
  metaAdAccountId: settings.metaAdAccountId,
  conversionsApi: settings.conversionsApi,
  refreshMinutes: settings.refreshMinutes,
});

function StatusBadge({ status }: { status: ConnectionStatus }) {
  return (
    <Badge size="sm" variant={status.variant}>
      {status.label}
    </Badge>
  );
}

export function IntegrationsSection({ initial }: IntegrationsSectionProps) {
  const [saved, setSaved] = useState(initial);
  const [fields, setFields] = useState(() => toFields(initial));
  const [tokenInput, setTokenInput] = useState("");
  const [serverErrors, setServerErrors] = useState<Record<string, string>>({});
  const [isSaving, startSaving] = useTransition();
  const [isUploading, setIsUploading] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);

  const hasKey = !!saved.serviceAccount;
  const hasToken = saved.metaAccessToken.saved || !!tokenInput;
  const checks = connectionChecks(fields, { hasKey, hasToken });

  const clearErrors = (keys: string[]) =>
    setServerErrors((current) => {
      const next = { ...current };
      keys.forEach((key) => delete next[key]);
      return next;
    });

  const set = (patch: Partial<IntegrationFields>) => {
    setFields((current) => ({ ...current, ...patch }));
    clearErrors(Object.keys(patch));
  };

  const textProps = (key: Exclude<keyof IntegrationFields, "conversionsApi" | "refreshMinutes">, message: string) => {
    const error = serverErrors[key] ?? integrationFieldError(key, fields[key], message);
    return {
      error,
      input: {
        value: fields[key],
        autoComplete: "off",
        spellCheck: false,
        "aria-invalid": !!error || undefined,
        onChange: (event: ChangeEvent<HTMLInputElement>) => set({ [key]: event.target.value.trim() }),
      },
    };
  };

  const gaMid = textProps("gaMeasurementId", "Must look like G-XXXXXXXXXX");
  const gaProp = textProps("gaPropertyId", "Numbers only, like 123456789");
  const gscSite = textProps("gscSite", "Use sc-domain:example.com or a URL ending in /");
  const gscVerification = textProps("gscVerification", "Paste the code from Search Console’s HTML tag option");
  const pixel = textProps("metaPixelId", "Pixel ID is 15 or 16 digits");
  const adAccount = textProps("metaAdAccountId", "Must look like act_1234567890");
  const tokenError = serverErrors.metaAccessToken;

  const tokenHint = tokenInput
    ? "New token will replace the saved one when you save."
    : saved.metaAccessToken.saved
      ? `A token is saved (ends in …${saved.metaAccessToken.endsWith}). Leave empty to keep it.`
      : "Business Settings › System users › Generate token with ads_read.";

  const uploadKey = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    setIsUploading(true);
    try {
      const { data } = await IntegrationClient.uploadServiceAccount(file);
      if (data) setSaved(data);
      toast.success("Key file uploaded", { description: file.name });
    } catch (error) {
      toast.error("Couldn’t upload key file", { description: apiErrorMessage(error) });
    } finally {
      setIsUploading(false);
    }
  };

  const testConnections = () => {
    const allOk = checks.ga && checks.gsc && checks.meta;
    const description = `${checks.ga ? "✓" : "✗"} Analytics  ${checks.gsc ? "✓" : "✗"} Search Console  ${checks.meta ? "✓" : "✗"} Meta`;
    if (allOk) toast.success("All 3 connections work", { description });
    else toast.error("Some connections need setup", { description });
  };

  const save = () =>
    startSaving(async () => {
      const result = await saveIntegrationsAction({ ...fields, metaAccessToken: tokenInput });
      setServerErrors(Object.fromEntries(result.fieldErrors.map((item) => [item.field, item.message])));

      if (!result.success || !result.data) {
        toast.error("Integrations weren’t saved", { description: result.message });
        return;
      }

      setSaved(result.data);
      setFields(toFields(result.data));
      setTokenInput("");
      toast.success("Integrations saved", { description: `Data refreshes every ${refreshLabel(result.data.refreshMinutes)}` });
    });

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h3 className="font-heading text-xl leading-[1.3] font-semibold text-ink">Integrations</h3>
          <p className="text-[12.5px] text-ink-3">
            Connect Google and Meta to see their numbers on the <Link href="/admin/analytics" className="font-semibold text-brand-text underline underline-offset-3 hover:text-brand">
              Analytics
            </Link> page.
          </p>
        </div>
        <div className={cn(formStyles.field, "min-w-55")}>
          <span className={formStyles.label}>Refresh data every</span>
          <SegmentedControl
            ariaLabel="Refresh data every"
            options={REFRESH_OPTIONS}
            value={`${fields.refreshMinutes}`}
            onChange={(value) => set({ refreshMinutes: Number(value) as RefreshMinutes })}
          />
        </div>
      </div>

      <div className="flex items-center gap-2.5 rounded-[14px] bg-[#eef4ff] px-4 py-3 text-[13.5px] text-[#2f5fb3]">
        <Icon name="lock" size={16} strokeWidth={1.8} className="flex-none" />
        <span>Keys and tokens are stored encrypted on the server. They are never sent to the browser or shown again after saving.</span>
      </div>

      <SettingsPanel>
        <SettingsMethodHeader
          badge={<SettingsTile icon="chart" tone="amber" />}
          title="Google Analytics 4"
          subtitle="Website traffic, sources, devices and realtime users"
        >
          <StatusBadge status={connectionStatus(checks.ga, !!(fields.gaMeasurementId || fields.gaPropertyId))} />
        </SettingsMethodHeader>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-4">
          <SettingsField label="Measurement ID" htmlFor="ga1" error={gaMid.error} hint="Adds the tracking tag to every store page.">
            <input id="ga1" placeholder="G-XXXXXXXXXX" className={inputClass} {...gaMid.input} />
          </SettingsField>
          <SettingsField label="Property ID" htmlFor="ga2" error={gaProp.error} hint="Admin › Property settings. Used to read reports.">
            <input id="ga2" inputMode="numeric" placeholder="123456789" className={inputClass} {...gaProp.input} />
          </SettingsField>
        </div>
      </SettingsPanel>

      <SettingsPanel>
        <SettingsMethodHeader
          badge={<SettingsTile icon="search" tone="sky" />}
          title="Google Search Console"
          subtitle="Google clicks, impressions, queries and positions"
        >
          <StatusBadge status={connectionStatus(checks.gsc, !!fields.gscSite)} />
        </SettingsMethodHeader>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-4">
          <SettingsField label="Site property" htmlFor="gs1" error={gscSite.error} hint="Use the exact property name shown in Search Console.">
            <input id="gs1" placeholder="sc-domain:example.com" className={cn(formStyles.input, "bg-surface")} {...gscSite.input} />
          </SettingsField>
          <SettingsField
            label="Verification code"
            labelNote="(optional)"
            htmlFor="gs2"
            error={gscVerification.error}
            hint="Only if the site isn’t verified yet. Adds the meta tag to the home page."
          >
            <input id="gs2" placeholder="google-site-verification=…" className={inputClass} {...gscVerification.input} />
          </SettingsField>
        </div>
      </SettingsPanel>

      <div className="flex flex-col gap-3.5 rounded-xl bg-surface p-5.5 shadow-[inset_0_0_0_1px_var(--line)]">
        <div className="flex items-center gap-3">
          <SettingsTile icon="lock" tone="gray" />
          <span className="flex min-w-0 flex-1 flex-col gap-0.5">
            <span className="font-heading text-[15px] leading-[1.3] font-semibold text-ink">Google service account</span>
            <span className="text-xs text-ink-3">One key reads both Analytics and Search Console</span>
          </span>
          <Button variant="soft" size="sm" onClick={() => fileInput.current?.click()} aria-busy={isUploading || undefined}>
            <Icon name="upload" size={15} strokeWidth={1.8} />
            {isUploading ? "Uploading…" : hasKey ? "Replace key file" : "Upload JSON key"}
          </Button>
          <input
            ref={fileInput}
            type="file"
            accept=".json,application/json"
            aria-label="Service account JSON key"
            className="hidden"
            onChange={uploadKey}
          />
        </div>
        {saved.serviceAccount && (
          <div className="flex flex-col gap-2.5 rounded-[12px] bg-surface-2 px-4 py-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <span className="flex min-w-0 flex-col gap-0.5">
                <span className="text-xs text-ink-3">Service account email</span>
                <b className="text-[13.5px] font-medium break-all text-ink tabular-nums">{saved.serviceAccount.email}</b>
              </span>
              <Button
                variant="square"
                size="icon-md"
                aria-label="Copy email"
                onClick={() =>
                  copyWithToast(saved.serviceAccount!.email, "Email copied", "Paste it into Analytics and Search Console user settings")
                }
              >
                <Icon name="copy" size={16} strokeWidth={1.8} />
              </Button>
            </div>
            <span className="text-xs text-ink-3">
              Add this email as a <b>Viewer</b> in Google Analytics and as a <b>Restricted user</b> in Search Console.
            </span>
          </div>
        )}
      </div>

      <SettingsPanel>
        <SettingsMethodHeader
          badge={<SettingsTile icon="meta" tone="lav" />}
          title="Meta Pixel & Ads"
          subtitle="Pixel events, ad spend, purchases and ROAS"
        >
          <StatusBadge status={connectionStatus(checks.meta, !!(fields.metaPixelId || fields.metaAdAccountId))} />
        </SettingsMethodHeader>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-4">
          <SettingsField label="Pixel ID" htmlFor="mp1" error={pixel.error}>
            <input id="mp1" inputMode="numeric" placeholder="15–16 digits" className={inputClass} {...pixel.input} />
          </SettingsField>
          <SettingsField label="Ad account ID" htmlFor="mp2" error={adAccount.error}>
            <input id="mp2" placeholder="act_1234567890" className={inputClass} {...adAccount.input} />
          </SettingsField>
          <SettingsField label="System user access token" htmlFor="mp3" error={tokenError} hint={tokenHint} className="col-span-full">
            <input
              id="mp3"
              type="password"
              autoComplete="off"
              spellCheck={false}
              placeholder="Paste a new token to replace"
              value={tokenInput}
              aria-invalid={!!tokenError || undefined}
              onChange={(event) => {
                setTokenInput(event.target.value.trim());
                clearErrors(["metaAccessToken"]);
              }}
              className={inputClass}
            />
          </SettingsField>
        </div>
        <div className="flex items-center gap-3 rounded-[12px] bg-surface px-4 py-3.5">
          <span className="flex flex-1 flex-col gap-0.5">
            <span className="text-sm font-medium text-ink">Conversions API</span>
            <span className="text-xs text-ink-3">Also send purchases from the server, so ad blockers don&apos;t hide sales from Meta</span>
          </span>
          <ToggleSwitch ariaLabel="Conversions API" checked={fields.conversionsApi} onChange={(conversionsApi) => set({ conversionsApi })} />
        </div>
      </SettingsPanel>

      <div className="flex flex-wrap justify-end gap-2.5">
        <Button variant="soft" onClick={testConnections}>
          <Icon name="refresh" size={16} strokeWidth={1.8} />
          Test connections
        </Button>
        <Button onClick={save} aria-busy={isSaving || undefined}>
          {isSaving ? "Saving…" : "Save integrations"}
        </Button>
      </div>
    </div>
  );
}
