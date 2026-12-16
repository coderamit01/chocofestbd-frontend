"use client";

import { useEffect, useState, useTransition } from "react";
import { toast } from "sonner";
import { sendToCourierAction } from "@/actions/courier.actions";
import { COURIER_NAMES, COURIER_NOTE_MAX, COURIERS, PATHAO_WEIGHT } from "@/config/couriers";
import { usePathaoLocations } from "@/hooks/use-pathao-locations";
import { usePathaoQuote } from "@/hooks/use-pathao-quote";
import { CourierClient } from "@/services/courier.client";
import type { Courier, CourierSendOptions, PathaoDeliveryType, PathaoItemType } from "@/types/courier";

export type CourierForm = {
  courier: Courier | null;
  cod: string;
  note: string;
  storeId: string;
  cityId: string;
  zoneId: string;
  areaId: string;
  deliveryType: string;
  itemType: string;
  weight: string;
  quantity: string;
  description: string;
};

const initialForm = (options: CourierSendOptions, note: string): CourierForm => {
  const { defaultCourier, enabled, pathao } = options;
  const first = COURIERS.find((item) => enabled[item.value])?.value ?? null;

  return {
    courier: defaultCourier && enabled[defaultCourier] ? defaultCourier : first,
    cod: String(Math.round(options.codAmount)),
    note,
    storeId: pathao?.storeId ? String(pathao.storeId) : "",
    cityId: pathao?.city ? String(pathao.city.city_id) : "",
    zoneId: pathao?.zone ? String(pathao.zone.zone_id) : "",
    areaId: pathao?.area ? String(pathao.area.area_id) : "",
    deliveryType: "48",
    itemType: "2",
    weight: String(pathao?.weight ?? PATHAO_WEIGHT.min),
    quantity: String(options.quantity),
    description: options.description,
  };
};

export function useCourierBooking(orderId: string, customerNote: string | null) {
  const [options, setOptions] = useState<CourierSendOptions | null>(null);
  const [loadError, setLoadError] = useState("");
  const [form, setForm] = useState<CourierForm | null>(null);
  const [isSending, startSending] = useTransition();

  useEffect(() => {
    let active = true;
    CourierClient.sendOptions(orderId)
      .then(({ data }) => {
        if (!active || !data) return;
        setOptions(data);
        setForm(initialForm(data, customerNote ?? ""));
      })
      .catch((error: unknown) => active && setLoadError(error instanceof Error ? error.message : "Couldn’t load courier options"));
    return () => {
      active = false;
    };
  }, [orderId, customerNote]);

  const isPathao = form?.courier === "PATHAO";
  const locations = usePathaoLocations(isPathao, form?.cityId ?? "", form?.zoneId ?? "");

  const weight = Number(form?.weight);
  const quantity = Number(form?.quantity);
  const cod = Number(form?.cod);
  const noteMax = COURIER_NOTE_MAX[form?.courier ?? "STEADFAST"];

  const codInvalid = !form || form.cod.trim() === "" || !Number.isFinite(cod) || cod < 0;
  const weightInvalid = isPathao && !(weight >= PATHAO_WEIGHT.min && weight <= PATHAO_WEIGHT.max);
  const quantityInvalid = isPathao && !(Number.isInteger(quantity) && quantity >= 1);
  const noteTooLong = !!form && form.note.length > noteMax;
  const locationMissing = isPathao && !(form.storeId && form.cityId && form.zoneId);

  const parcel =
    form && isPathao && !locationMissing && !weightInvalid
      ? {
          storeId: Number(form.storeId),
          cityId: Number(form.cityId),
          zoneId: Number(form.zoneId),
          weight,
          deliveryType: Number(form.deliveryType) as PathaoDeliveryType,
          itemType: Number(form.itemType) as PathaoItemType,
        }
      : null;
  const quote = usePathaoQuote(parcel);

  const update = (patch: Partial<CourierForm>) =>
    setForm((current) => {
      if (!current) return current;
      if (patch.cityId !== undefined) return { ...current, ...patch, zoneId: "", areaId: "" };
      if (patch.zoneId !== undefined) return { ...current, ...patch, areaId: "" };
      return { ...current, ...patch };
    });

  const invalid = !form?.courier || codInvalid || weightInvalid || quantityInvalid || noteTooLong || locationMissing;

  const send = () => {
    if (!form?.courier || invalid) return;
    const { courier } = form;

    startSending(async () => {
      const result = await sendToCourierAction(orderId, {
        courier,
        codAmount: Math.round(cod),
        note: form.note.trim(),
        ...(parcel && {
          pathao: { ...parcel, areaId: form.areaId ? Number(form.areaId) : null, quantity, description: form.description.trim() },
        }),
      });
      if (!result.success) {
        toast.error(`Couldn’t book on ${COURIER_NAMES[courier]}`, { description: result.message });
        return;
      }
      toast.success(`Parcel booked on ${COURIER_NAMES[courier]}`);
    });
  };

  return { options, loadError, form, update, locations, quote, cod, noteMax, codInvalid, weightInvalid, quantityInvalid, noteTooLong, invalid, isSending, send };
}
