"use client";

import { useEffect, useState, useTransition, type ReactNode } from "react";
import { toast } from "sonner";
import { saveCourierSettingsAction, testCourierAction } from "@/actions/courier.actions";
import { NativeSelect } from "@/components/admin/couriers/native-select";
import { Icon } from "@/components/shared/icon";
import { SegmentedControl } from "@/components/shared/segmented-control";
import { ToggleSwitch } from "@/components/shared/toggle-switch";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { COURIERS, PATHAO_WEIGHT } from "@/config/couriers";
import { copyWithToast } from "@/lib/clipboard";
import { formStyles } from "@/lib/form-styles";
import { cn, formatTaka } from "@/lib/utils";
import { CourierClient } from "@/services/courier.client";
import type { Courier, CourierEnvironment, CourierSettings, PathaoStore } from "@/types/courier";
import { SettingsCallout, SettingsField, SettingsMethodHeader, SettingsMonogram, SettingsPanel, SettingsSectionHeader } from "./settings-field";

type CouriersSectionProps = { initial: CourierSettings };

type Draft = {
  defaultCourier: Courier | null;
  autoUpdateStatus: boolean;
  pathao: Pick<CourierSettings["pathao"], "enabled" | "environment" | "clientId" | "username" | "storeId" | "defaultWeight">;
  steadfast: Pick<CourierSettings["steadfast"], "enabled" | "apiKey">;
};

const toDraft = (settings: CourierSettings): Draft => ({
  defaultCourier: settings.defaultCourier,
  autoUpdateStatus: settings.autoUpdateStatus,
  pathao: {
    enabled: settings.pathao.enabled,
    environment: settings.pathao.environment,
    clientId: settings.pathao.clientId,
    username: settings.pathao.username,
    storeId: settings.pathao.storeId,
    defaultWeight: settings.pathao.defaultWeight,
  },
  steadfast: { enabled: settings.steadfast.enabled, apiKey: settings.steadfast.apiKey },
});

const ENVIRONMENTS: { value: CourierEnvironment; label: string }[] = [
  { value: "sandbox", label: "Sandbox" },
  { value: "live", label: "Live" },
];

const inputClass = cn(formStyles.input, "bg-surface");
const monoClass = cn(inputClass, "font-mono");
const courier = (value: Courier) => COURIERS.find((item) => item.value === value)!;

function SecretInput({ id, value, saved, onChange, placeholder }: { id: string; value: string; saved: boolean; onChange: (value: string) => void; placeholder: string }) {
  return (
    <input
      id={id}
      type="password"
      autoComplete="off"
      spellCheck={false}
      value={value}
      placeholder={saved ? "Saved · paste a new one to replace" : placeholder}
      onChange={(event) => onChange(event.target.value.trim())}
      className={monoClass}
    />
  );
}

/** A value staff paste into the courier’s dashboard, with a copy button */
function CopyRow({ label, value, secret }: { label: string; value: string; secret?: boolean }) {
  const [shown, setShown] = useState(!secret);
  return (
    <div className="flex flex-col gap-1">
      <span className="text-xs text-ink-3">{label}</span>
      <div className="flex items-center gap-2 rounded-[10px] bg-surface px-3 py-2">
        <span className="min-w-0 flex-1 truncate font-mono text-[13px] text-ink">{shown ? value : "•".repeat(Math.min(value.length, 28))}</span>
        {secret && (
          <Button variant="ghost" size="xs" onClick={() => setShown(!shown)}>
            {shown ? "Hide" : "Show"}
          </Button>
        )}
        <Button variant="ghost" size="icon-xs" aria-label={`Copy ${label.toLowerCase()}`} onClick={() => copyWithToast(value, "Copied", label)}>
          <Icon name="copy" size={14} strokeWidth={1.8} />
        </Button>
      </div>
    </div>
  );
}

function WebhookBox({ children, steps }: { children: ReactNode; steps: string }) {
  return (
    <div className="flex flex-col gap-3 rounded-[12px] bg-surface-3/60 p-4">
      <div className="flex flex-col gap-0.5">
        <span className="text-sm font-medium text-ink">Automatic status updates (webhook)</span>
        <span className="text-xs text-ink-3">{steps}</span>
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-3">{children}</div>
    </div>
  );
}

export function CouriersSection({ initial }: CouriersSectionProps) {
  const [saved, setSaved] = useState(initial);
  const [draft, setDraft] = useState(() => toDraft(initial));
  const [secrets, setSecrets] = useState({ clientSecret: "", password: "", secretKey: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [stores, setStores] = useState<PathaoStore[]>([]);
  const [balance, setBalance] = useState<number | null>(null);
  const [testing, setTesting] = useState<Courier | null>(null);
  const [isSaving, startSaving] = useTransition();

  const pathaoReady = saved.pathao.enabled && !!saved.pathao.clientId && saved.pathao.clientSecretSaved;

  // Saved Pathao account: load its stores for the store picker
  useEffect(() => {
    if (!pathaoReady) return;
    let cancelled = false;
    CourierClient.pathaoStores()
      .then(({ data }) => !cancelled && setStores(data ?? []))
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [pathaoReady, saved.pathao.environment, saved.pathao.clientId]);

  const setPathao = (patch: Partial<Draft["pathao"]>) => setDraft((current) => ({ ...current, pathao: { ...current.pathao, ...patch } }));
  const setSteadfast = (patch: Partial<Draft["steadfast"]>) => setDraft((current) => ({ ...current, steadfast: { ...current.steadfast, ...patch } }));
  const errorFor = (path: string) => errors[path];

  const save = () =>
    startSaving(async () => {
      const result = await saveCourierSettingsAction({
        ...draft,
        pathao: { ...draft.pathao, clientSecret: secrets.clientSecret, password: secrets.password },
        steadfast: { ...draft.steadfast, secretKey: secrets.secretKey },
      });
      setErrors(Object.fromEntries((result.fieldErrors ?? []).map((item) => [item.field, item.message])));

      if (!result.success || !result.data) {
        toast.error("Courier settings weren’t saved", { description: result.message });
        return;
      }

      setSaved(result.data);
      setDraft(toDraft(result.data));
      setSecrets({ clientSecret: "", password: "", secretKey: "" });
      toast.success("Courier settings saved");
    });

  const test = async (value: Courier) => {
    setTesting(value);
    const result = await testCourierAction(value);
    setTesting(null);

    if (!result.success) {
      toast.error(`Couldn’t connect to ${courier(value).name}`, { description: result.message });
      return;
    }
    if (result.data?.stores) setStores(result.data.stores);
    if (result.data?.balance !== undefined) setBalance(result.data.balance);
    toast.success(result.message);
  };

  const dirty = JSON.stringify(draft) !== JSON.stringify(toDraft(saved)) || Object.values(secrets).some(Boolean);
  const enabledCouriers = COURIERS.filter((item) => (item.value === "PATHAO" ? draft.pathao.enabled : draft.steadfast.enabled));

  return (
    <div className="flex flex-col gap-6">
      <SettingsSectionHeader title="Couriers" description="Send orders to Pathao or Steadfast and get their delivery updates on the order." />

      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-4">
        <SettingsField label="Default courier" htmlFor="c-default" hint="Pre-selected when staff send an order.">
          <NativeSelect
            id="c-default"
            value={draft.defaultCourier ?? ""}
            placeholder="Ask every time"
            options={enabledCouriers.map((item) => ({ value: item.value, label: item.name }))}
            onChange={(event) => setDraft((current) => ({ ...current, defaultCourier: (event.target.value || null) as Courier | null }))}
          />
        </SettingsField>
        <div className="flex items-center gap-3 self-end rounded-[12px] bg-surface-2 px-4 py-3">
          <span className="flex flex-1 flex-col gap-0.5">
            <span className="text-sm font-medium text-ink">Update order status automatically</span>
            <span className="text-xs text-ink-3">Picked up → Shipped, delivered → Delivered, returned → Returned</span>
          </span>
          <ToggleSwitch
            ariaLabel="Update order status automatically"
            checked={draft.autoUpdateStatus}
            onChange={(autoUpdateStatus) => setDraft((current) => ({ ...current, autoUpdateStatus }))}
          />
        </div>
      </div>

      <div className="flex items-center gap-2.5 rounded-[14px] bg-[#eef4ff] px-4 py-3 text-[13.5px] text-[#2f5fb3]">
        <Icon name="lock" size={16} strokeWidth={1.8} className="flex-none" />
        <span>Secrets and passwords are stored encrypted on the server and never shown again after saving.</span>
      </div>

      <SettingsPanel>
        <SettingsMethodHeader
          badge={<SettingsMonogram label={courier("PATHAO").short} color={courier("PATHAO").color} />}
          title="Pathao"
          subtitle={draft.pathao.enabled ? `On · ${draft.pathao.environment === "live" ? "Live" : "Sandbox"}` : "Off"}
        >
          <ToggleSwitch ariaLabel="Use Pathao" checked={draft.pathao.enabled} onChange={(enabled) => setPathao({ enabled })} />
        </SettingsMethodHeader>

        {draft.pathao.enabled && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <SegmentedControl
                ariaLabel="Pathao environment"
                options={ENVIRONMENTS}
                value={draft.pathao.environment}
                onChange={(environment) => setPathao({ environment })}
              />
              {draft.pathao.environment === "live" && <Badge variant="warning" size="sm">Real parcels</Badge>}
            </div>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-4">
              <SettingsField label="Client ID" htmlFor="p-id" error={errorFor("pathao.clientId")}>
                <input id="p-id" autoComplete="off" spellCheck={false} value={draft.pathao.clientId} onChange={(event) => setPathao({ clientId: event.target.value.trim() })} className={monoClass} />
              </SettingsField>
              <SettingsField label="Client secret" htmlFor="p-secret" error={errorFor("pathao.clientSecret")}>
                <SecretInput id="p-secret" value={secrets.clientSecret} saved={saved.pathao.clientSecretSaved} placeholder="From Pathao Merchant › Developer API" onChange={(clientSecret) => setSecrets((current) => ({ ...current, clientSecret }))} />
              </SettingsField>
              <SettingsField label="Merchant email" labelNote="(optional)" htmlFor="p-user" error={errorFor("pathao.username")} hint="Only if Pathao gave you a username and password for the API.">
                <input id="p-user" type="email" autoComplete="off" value={draft.pathao.username} onChange={(event) => setPathao({ username: event.target.value.trim() })} className={inputClass} />
              </SettingsField>
              <SettingsField label="Password" labelNote="(optional)" htmlFor="p-pass" error={errorFor("pathao.password")}>
                <SecretInput id="p-pass" value={secrets.password} saved={saved.pathao.passwordSaved} placeholder="Merchant account password" onChange={(password) => setSecrets((current) => ({ ...current, password }))} />
              </SettingsField>
              <SettingsField label="Pickup store" htmlFor="p-store" hint={stores.length ? "Parcels are picked up from this store." : "Save and test the connection to load your stores."}>
                <NativeSelect
                  id="p-store"
                  value={draft.pathao.storeId ? String(draft.pathao.storeId) : ""}
                  placeholder="Pathao default store"
                  disabled={!stores.length}
                  options={stores.map((store) => ({ value: String(store.store_id), label: store.store_name }))}
                  onChange={(event) => setPathao({ storeId: event.target.value ? Number(event.target.value) : null })}
                  className="bg-surface"
                />
              </SettingsField>
              <SettingsField label="Default parcel weight (kg)" htmlFor="p-weight" error={errorFor("pathao.defaultWeight")} hint={`${PATHAO_WEIGHT.min}–${PATHAO_WEIGHT.max} kg`}>
                <input
                  id="p-weight"
                  type="number"
                  inputMode="decimal"
                  min={PATHAO_WEIGHT.min}
                  max={PATHAO_WEIGHT.max}
                  step={PATHAO_WEIGHT.step}
                  value={draft.pathao.defaultWeight}
                  onChange={(event) => setPathao({ defaultWeight: Number(event.target.value) })}
                  className={cn(inputClass, "tabular-nums")}
                />
              </SettingsField>
            </div>
            <WebhookBox steps="In Pathao Merchant › Developer API › Webhook, add this URL and secret, then save there.">
              <CopyRow label="Webhook URL" value={saved.pathao.webhookUrl} />
              <CopyRow label="Webhook secret" value={saved.pathao.webhookSecret} secret />
            </WebhookBox>
            <div className="flex flex-wrap items-center gap-2.5">
              <Button variant="outline" size="sm" onClick={() => test("PATHAO")} disabled={dirty || !saved.pathao.clientSecretSaved} aria-busy={testing === "PATHAO" || undefined}>
                <Icon name="refresh" size={15} strokeWidth={1.8} />
                {testing === "PATHAO" ? "Testing…" : "Test connection"}
              </Button>
              {dirty && <span className="text-xs text-ink-3">Save first, then test.</span>}
            </div>
          </>
        )}
      </SettingsPanel>

      <SettingsPanel>
        <SettingsMethodHeader
          badge={<SettingsMonogram label={courier("STEADFAST").short} color={courier("STEADFAST").color} />}
          title="Steadfast"
          subtitle={draft.steadfast.enabled ? (balance !== null ? `On · Balance ${formatTaka(balance)}` : "On") : "Off"}
        >
          <ToggleSwitch ariaLabel="Use Steadfast" checked={draft.steadfast.enabled} onChange={(enabled) => setSteadfast({ enabled })} />
        </SettingsMethodHeader>

        {draft.steadfast.enabled && (
          <>
            <SettingsCallout tone="warning">Steadfast has no sandbox. Every parcel you send is a real booking.</SettingsCallout>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-4">
              <SettingsField label="API key" htmlFor="s-key" error={errorFor("steadfast.apiKey")}>
                <input id="s-key" autoComplete="off" spellCheck={false} value={draft.steadfast.apiKey} onChange={(event) => setSteadfast({ apiKey: event.target.value.trim() })} className={monoClass} />
              </SettingsField>
              <SettingsField label="Secret key" htmlFor="s-secret" error={errorFor("steadfast.secretKey")}>
                <SecretInput id="s-secret" value={secrets.secretKey} saved={saved.steadfast.secretKeySaved} placeholder="From Steadfast portal › API" onChange={(secretKey) => setSecrets((current) => ({ ...current, secretKey }))} />
              </SettingsField>
            </div>
            <WebhookBox steps="In the Steadfast portal › API › Webhook, add this URL and use the token as the Bearer auth token.">
              <CopyRow label="Webhook URL" value={saved.steadfast.webhookUrl} />
              <CopyRow label="Auth token" value={saved.steadfast.webhookToken} secret />
            </WebhookBox>
            <div className="flex flex-wrap items-center gap-2.5">
              <Button variant="outline" size="sm" onClick={() => test("STEADFAST")} disabled={dirty || !saved.steadfast.secretKeySaved} aria-busy={testing === "STEADFAST" || undefined}>
                <Icon name="refresh" size={15} strokeWidth={1.8} />
                {testing === "STEADFAST" ? "Testing…" : "Test connection"}
              </Button>
              {dirty && <span className="text-xs text-ink-3">Save first, then test.</span>}
            </div>
          </>
        )}
      </SettingsPanel>

      <div className="flex justify-end">
        <Button onClick={save} disabled={!dirty} aria-busy={isSaving || undefined}>
          {isSaving ? "Saving…" : "Save couriers"}
        </Button>
      </div>
    </div>
  );
}
