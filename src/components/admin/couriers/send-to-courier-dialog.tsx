"use client";

import Link from "next/link";
import { useEffect, useState, useTransition } from "react";
import { toast } from "sonner";
import { sendToCourierAction } from "@/actions/courier.actions";
import { FormDialog } from "@/components/shared/form-dialog";
import { Icon } from "@/components/shared/icon";
import { SegmentedControl } from "@/components/shared/segmented-control";
import { Button, buttonVariants } from "@/components/ui/button";
import { COURIER_NAMES, COURIERS, PATHAO_WEIGHT } from "@/config/couriers";
import { formStyles } from "@/lib/form-styles";
import { cn, formatTaka } from "@/lib/utils";
import { CourierClient } from "@/services/courier.client";
import type { Courier, CourierSendOptions, PathaoArea, PathaoCity, PathaoStore, PathaoZone } from "@/types/courier";
import { SettingsField } from "../settings/settings-field";
import { NativeSelect } from "./native-select";

const COURIER_SETTINGS_PATH = "/admin/settings?tab=couriers";

type SendToCourierDialogProps = {
  orderId: string;
  orderNumber: string;
  address: string;
  onClose: () => void;
};

type PathaoChoice = { storeId: string; cityId: string; zoneId: string; areaId: string; weight: number };

const ids = (value: string) => (value ? Number(value) : null);

export function SendToCourierDialog({ orderId, orderNumber, address, onClose }: SendToCourierDialogProps) {
  const [options, setOptions] = useState<CourierSendOptions | null>(null);
  const [loadError, setLoadError] = useState("");
  const [courier, setCourier] = useState<Courier | null>(null);
  const [cod, setCod] = useState("");
  const [note, setNote] = useState("");
  const [choice, setChoice] = useState<PathaoChoice>({ storeId: "", cityId: "", zoneId: "", areaId: "", weight: 0.5 });
  const [stores, setStores] = useState<PathaoStore[]>([]);
  const [cities, setCities] = useState<PathaoCity[]>([]);
  const [zones, setZones] = useState<PathaoZone[]>([]);
  const [areas, setAreas] = useState<PathaoArea[]>([]);
  const [price, setPrice] = useState<number | null>(null);
  const [balance, setBalance] = useState<number | null>(null);
  const [sending, startSending] = useTransition();

  // Start: the order’s suggested courier, COD amount and Pathao match
  useEffect(() => {
    let cancelled = false;
    CourierClient.sendOptions(orderId)
      .then(({ data }) => {
        if (cancelled || !data) return;
        const enabled = COURIERS.filter((item) => data.enabled[item.value]).map((item) => item.value);
        setOptions(data);
        setCourier(data.defaultCourier && data.enabled[data.defaultCourier] ? data.defaultCourier : (enabled[0] ?? null));
        setCod(String(Math.round(data.codAmount)));
        if (data.pathao) {
          setChoice({
            storeId: data.pathao.storeId ? String(data.pathao.storeId) : "",
            cityId: data.pathao.city ? String(data.pathao.city.city_id) : "",
            zoneId: data.pathao.zone ? String(data.pathao.zone.zone_id) : "",
            areaId: data.pathao.area ? String(data.pathao.area.area_id) : "",
            weight: data.pathao.weight,
          });
        }
      })
      .catch((error: unknown) => !cancelled && setLoadError(error instanceof Error ? error.message : "Couldn’t load courier options"));
    return () => {
      cancelled = true;
    };
  }, [orderId]);

  const pathaoOn = courier === "PATHAO" && !!options?.enabled.PATHAO;

  // Pathao stores and cities, once
  useEffect(() => {
    if (!pathaoOn) return;
    let cancelled = false;
    Promise.all([CourierClient.pathaoStores(), CourierClient.pathaoCities()])
      .then(([storeList, cityList]) => {
        if (cancelled) return;
        setStores(storeList.data ?? []);
        setCities(cityList.data ?? []);
      })
      .catch((error: unknown) => !cancelled && toast.error("Couldn’t load Pathao locations", { description: error instanceof Error ? error.message : undefined }));
    return () => {
      cancelled = true;
    };
  }, [pathaoOn]);

  // Zones for the chosen city
  useEffect(() => {
    if (!pathaoOn || !choice.cityId) return;
    let cancelled = false;
    CourierClient.pathaoZones(Number(choice.cityId))
      .then(({ data }) => !cancelled && setZones(data ?? []))
      .catch(() => !cancelled && setZones([]));
    return () => {
      cancelled = true;
    };
  }, [pathaoOn, choice.cityId]);

  // Areas for the chosen zone
  useEffect(() => {
    if (!pathaoOn || !choice.zoneId) return;
    let cancelled = false;
    CourierClient.pathaoAreas(Number(choice.zoneId))
      .then(({ data }) => !cancelled && setAreas(data ?? []))
      .catch(() => !cancelled && setAreas([]));
    return () => {
      cancelled = true;
    };
  }, [pathaoOn, choice.zoneId]);

  // Pathao delivery charge for the current choice
  useEffect(() => {
    if (!pathaoOn || !choice.storeId || !choice.cityId || !choice.zoneId) return;
    let cancelled = false;
    const timer = setTimeout(() => {
      CourierClient.pathaoQuote({ storeId: Number(choice.storeId), cityId: Number(choice.cityId), zoneId: Number(choice.zoneId), weight: choice.weight })
        .then(({ data }) => !cancelled && setPrice(data?.price ?? null))
        .catch(() => !cancelled && setPrice(null));
    }, 300);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [pathaoOn, choice.storeId, choice.cityId, choice.zoneId, choice.weight]);

  // Steadfast balance
  useEffect(() => {
    if (courier !== "STEADFAST" || !options?.enabled.STEADFAST) return;
    let cancelled = false;
    CourierClient.steadfastBalance()
      .then(({ data }) => !cancelled && setBalance(data?.balance ?? null))
      .catch(() => !cancelled && setBalance(null));
    return () => {
      cancelled = true;
    };
  }, [courier, options]);

  const setPathao = (patch: Partial<PathaoChoice>) => {
    setChoice((current) => ({ ...current, ...patch }));
    if (patch.cityId !== undefined) {
      setChoice((current) => ({ ...current, zoneId: "", areaId: "" }));
      setZones([]);
      setAreas([]);
      setPrice(null);
    }
    if (patch.zoneId !== undefined) {
      setChoice((current) => ({ ...current, areaId: "" }));
      setAreas([]);
    }
  };

  const codAmount = Number(cod);
  const codInvalid = cod === "" || !Number.isFinite(codAmount) || codAmount < 0;
  const pathaoIncomplete = pathaoOn && (!choice.storeId || !choice.cityId || !choice.zoneId);
  const weightInvalid = pathaoOn && (choice.weight < PATHAO_WEIGHT.min || choice.weight > PATHAO_WEIGHT.max);
  const enabledCouriers = COURIERS.filter((item) => options?.enabled[item.value]);
  const match = options?.pathao;
  const matched = !!match?.city && !!match.zone;

  const send = () => {
    if (!courier || codInvalid || pathaoIncomplete || weightInvalid) return;
    startSending(async () => {
      const result = await sendToCourierAction(orderId, {
        courier,
        codAmount: Math.round(codAmount),
        note: note.trim(),
        ...(courier === "PATHAO" && {
          pathao: { storeId: Number(choice.storeId), cityId: Number(choice.cityId), zoneId: Number(choice.zoneId), areaId: ids(choice.areaId), weight: choice.weight },
        }),
      });
      if (!result.success) {
        toast.error(`Couldn’t send to ${COURIER_NAMES[courier]}`, { description: result.message });
        return;
      }
      toast.success(`Sent to ${COURIER_NAMES[courier]}`, { description: `Order #${orderNumber}` });
      onClose();
    });
  };

  const noneEnabled = !!options && !enabledCouriers.length;

  return (
    <FormDialog
      open
      onOpenChange={(open) => !open && onClose()}
      title="Send to courier"
      description={`Book a parcel for order #${orderNumber}.`}
      className="sm:max-w-[560px]"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            onClick={send}
            disabled={!courier || noneEnabled || codInvalid || pathaoIncomplete || weightInvalid}
            aria-busy={sending || undefined}
          >
            <Icon name="truck" size={17} strokeWidth={1.8} />
            {sending ? "Sending…" : courier ? `Send to ${COURIER_NAMES[courier]}` : "Send"}
          </Button>
        </>
      }
    >
      {loadError ? (
        <p className="text-sm text-danger">{loadError}</p>
      ) : !options ? (
        <div className="flex flex-col gap-3" aria-busy="true">
          <span className="skel h-9 w-56 rounded-[10px]" />
          <span className="skel h-10.5 rounded-[10px]" />
          <span className="skel h-10.5 rounded-[10px]" />
        </div>
      ) : noneEnabled ? (
        <div className="flex flex-col items-start gap-3">
          <p className="text-sm text-ink-2">No courier is turned on yet. Add Pathao or Steadfast in Settings first.</p>
          <Link href={COURIER_SETTINGS_PATH} className={buttonVariants({ size: "sm" })}>
            Open courier settings
          </Link>
        </div>
      ) : (
        <>
          {enabledCouriers.length > 1 && (
            <SegmentedControl
              ariaLabel="Courier"
              options={enabledCouriers.map((item) => ({ value: item.value, label: item.name }))}
              value={courier ?? enabledCouriers[0]!.value}
              onChange={setCourier}
            />
          )}

          <div className="rounded-[12px] bg-surface-2 px-3.5 py-3 text-[13px] text-ink-2">
            <span className="text-xs text-ink-3">Deliver to</span>
            <p className="mt-0.5 text-ink">{address}</p>
          </div>

          {pathaoOn && (
            <>
              {match?.error ? (
                <p className="text-[12.5px] text-danger">{match.error}</p>
              ) : (
                <p className={cn("flex items-center gap-1.5 text-[12.5px]", matched ? "text-success" : "text-warning")}>
                  <Icon name={matched ? "check" : "alert"} size={14} strokeWidth={2} />
                  {matched ? "Matched the address to a Pathao city and zone. Check before sending." : "Couldn’t match the address. Choose the city and zone."}
                </p>
              )}
              <div className="grid grid-cols-2 gap-3 max-[560px]:grid-cols-1">
                <SettingsField label="Pickup store" htmlFor="cd-store">
                  <NativeSelect id="cd-store" value={choice.storeId} placeholder="Choose a store" options={stores.map((store) => ({ value: String(store.store_id), label: store.store_name }))} onChange={(event) => setPathao({ storeId: event.target.value })} />
                </SettingsField>
                <SettingsField label="Weight (kg)" htmlFor="cd-weight" error={weightInvalid ? `${PATHAO_WEIGHT.min}–${PATHAO_WEIGHT.max} kg` : undefined}>
                  <input
                    id="cd-weight"
                    type="number"
                    inputMode="decimal"
                    min={PATHAO_WEIGHT.min}
                    max={PATHAO_WEIGHT.max}
                    step={PATHAO_WEIGHT.step}
                    value={choice.weight}
                    aria-invalid={weightInvalid || undefined}
                    onChange={(event) => setPathao({ weight: Number(event.target.value) })}
                    className={cn(formStyles.input, "tabular-nums")}
                  />
                </SettingsField>
                <SettingsField label="City" htmlFor="cd-city">
                  <NativeSelect id="cd-city" value={choice.cityId} placeholder="Choose a city" options={cities.map((city) => ({ value: String(city.city_id), label: city.city_name }))} onChange={(event) => setPathao({ cityId: event.target.value })} />
                </SettingsField>
                <SettingsField label="Zone" htmlFor="cd-zone">
                  <NativeSelect id="cd-zone" value={choice.zoneId} placeholder={choice.cityId ? "Choose a zone" : "Choose a city first"} disabled={!choice.cityId} options={zones.map((zone) => ({ value: String(zone.zone_id), label: zone.zone_name }))} onChange={(event) => setPathao({ zoneId: event.target.value })} />
                </SettingsField>
                <SettingsField label="Area" labelNote="(optional)" htmlFor="cd-area" className="col-span-full">
                  <NativeSelect id="cd-area" value={choice.areaId} placeholder={choice.zoneId ? "No specific area" : "Choose a zone first"} disabled={!choice.zoneId} options={areas.map((area) => ({ value: String(area.area_id), label: area.area_name }))} onChange={(event) => setPathao({ areaId: event.target.value })} />
                </SettingsField>
              </div>
              {match?.environment === "sandbox" && <p className="text-xs text-ink-3">Pathao sandbox: this is a test booking, not a real parcel.</p>}
            </>
          )}

          <div className="grid grid-cols-2 gap-3 max-[560px]:grid-cols-1">
            <SettingsField label="Cash to collect (৳)" htmlFor="cd-cod" error={codInvalid ? "Enter 0 or more" : undefined} hint="0 when the order is already paid.">
              <input id="cd-cod" type="number" inputMode="numeric" min={0} value={cod} aria-invalid={codInvalid || undefined} onChange={(event) => setCod(event.target.value)} className={cn(formStyles.input, "tabular-nums")} />
            </SettingsField>
            <SettingsField label="Note for the courier" labelNote="(optional)" htmlFor="cd-note">
              <input id="cd-note" value={note} maxLength={200} placeholder="e.g. Fragile, call before delivery" onChange={(event) => setNote(event.target.value)} className={formStyles.input} />
            </SettingsField>
          </div>

          {courier === "PATHAO" && price !== null && (
            <p className="text-[13px] text-ink-2">
              Pathao delivery charge: <b className="font-semibold text-ink">{formatTaka(price)}</b>
            </p>
          )}
          {courier === "STEADFAST" && balance !== null && (
            <p className="text-[13px] text-ink-2">
              Steadfast balance: <b className="font-semibold text-ink">{formatTaka(balance)}</b>
            </p>
          )}
        </>
      )}
    </FormDialog>
  );
}
