"use client";

import { useCallback, useState, useTransition } from "react";
import { toast } from "sonner";
import { createOrderAction } from "@/actions/order.actions";
import { useCouponPreview } from "@/hooks/use-coupon-preview";
import { usePhoneCustomer } from "@/hooks/use-phone-customer";
import { detectLocation, suggestZone } from "@/lib/detect-location";
import { EMPTY_NEW_ORDER, isPhone, newOrderPayload, orderLines, orderTotals, paymentOutcome, sourceName, validateNewOrder } from "@/lib/new-order";
import { clearNewOrderDraft, readNewOrderDraft, saveNewOrderDraft } from "@/lib/new-order-draft";
import { plural } from "@/lib/order-display";
import { formatTaka } from "@/lib/utils";
import type { CreatedOrder, NewOrderErrors, NewOrderField, NewOrderForm } from "@/types/new-order";
import type { CheckoutPaymentMethod, CustomerMatch, OrderFormOptions } from "@/types/order";

const ERROR_FIELDS: Partial<Record<keyof NewOrderForm, NewOrderField[]>> = {
  source: ["source"],
  sourceOther: ["source"],
  name: ["name"],
  phone: ["phone"],
  address: ["address", "location"],
  district: ["location"],
  area: ["location"],
  zoneId: ["zone"],
  lines: ["items"],
  method: ["sender", "transactionId"],
  sender: ["sender"],
  transactionId: ["transactionId"],
};

const savedAddress = ({ address }: CustomerMatch): Partial<NewOrderForm> =>
  address ? { address: address.address, district: address.district, area: address.area, zoneId: address.deliveryZoneId } : {};

const withEnabledMethod = (form: NewOrderForm, { paymentMethods }: OrderFormOptions): NewOrderForm => {
  const enabled = paymentMethods.filter((option) => option.enabled);
  const isEnabled = enabled.some((option) => option.method === form.method);
  return isEnabled || !enabled.length ? form : { ...form, method: enabled[0].method };
};

export function useNewOrder(options: OrderFormOptions) {
  const [draft, setDraft] = useState(readNewOrderDraft);
  const [form, setForm] = useState(() => withEnabledMethod(draft?.form ?? EMPTY_NEW_ORDER, options));
  const [couponCode, setCouponCode] = useState(draft?.form.coupon.trim().toUpperCase() ?? "");
  const [errors, setErrors] = useState<NewOrderErrors>({});
  const [created, setCreated] = useState<CreatedOrder | null>(null);
  const [isCreating, startCreating] = useTransition();

  const update = (patch: Partial<NewOrderForm>) => {
    const cleared = (Object.keys(patch) as (keyof NewOrderForm)[]).flatMap((key) => ERROR_FIELDS[key] ?? []);
    setForm((current) => ({ ...current, ...patch }));
    setErrors((current) => ({ ...current, ...Object.fromEntries(cleared.map((field) => [field, false])) }));
  };

  const fillEmpty = useCallback((customer: CustomerMatch) => {
    setForm((current) => ({
      ...current,
      name: current.name || customer.name,
      ...(!current.address && savedAddress(customer)),
    }));
    setErrors((current) => ({ ...current, name: false, ...(customer.address && { address: false, location: false, zone: false }) }));
  }, []);
  const customer = usePhoneCustomer(form.phone, fillEmpty);

  const zone = options.zones.find((item) => item.id === form.zoneId && item.isActive);
  const detected = detectLocation(form.address, options.districts);
  const district = form.district || detected.district;
  const area = form.district ? form.area : detected.area;

  const zoneFor = (location: { district: string; area: string }) => {
    const zoneId = suggestZone(location, options.zones);
    return zoneId ? { zoneId } : {};
  };

  const changeAddress = (address: string, patch: Partial<NewOrderForm> = {}) => {
    const next = detectLocation(address, options.districts);
    const moved = !!next.district && next.district !== district;
    update({
      ...patch,
      address,
      ...((next.district || !address) && { district: "", area: "" }),
      ...((moved || !form.zoneId) && zoneFor(next)),
    });
  };

  const changeLocation = (nextDistrict: string, nextArea: string) =>
    update({ district: nextDistrict, area: nextArea, ...((nextDistrict !== district || !form.zoneId) && zoneFor({ district: nextDistrict, area: nextArea })) });

  const lines = orderLines(form, options.products);
  const coupon = useCouponPreview(
    couponCode && lines.length
      ? {
          items: lines.map((line) => ({ productId: line.product.id, quantity: line.quantity })),
          couponCode,
          ...(zone && { deliveryZoneId: zone.id }),
          ...(isPhone(form.phone) && { phone: form.phone }),
        }
      : null
  );
  const totals = orderTotals(form, lines, zone, coupon);

  const chooseMethod = (method: CheckoutPaymentMethod) => {
    if (method === form.method) return;
    update({ method, sender: method === "COD" || method === "BANK_TRANSFER" ? "" : form.phone, transactionId: "" });
  };

  const applyCoupon = () => {
    setCouponCode(form.coupon.trim().toUpperCase());
    setErrors((current) => ({ ...current, coupon: false }));
  };

  const updateCoupon = (value: string) => {
    update({ coupon: value });
    setCouponCode("");
    setErrors((current) => ({ ...current, coupon: false }));
  };

  const setQuantity = (productId: string, quantity: number) => {
    const exists = form.lines.some((line) => line.productId === productId);
    const next = exists ? form.lines.map((line) => (line.productId === productId ? { ...line, quantity } : line)) : [...form.lines, { productId, quantity }];
    update({ lines: next.filter((line) => line.quantity > 0) });
  };

  const applySavedAddress = () => customer && update({ name: customer.name, ...savedAddress(customer) });

  const saveDraft = () => {
    const savedAt = saveNewOrderDraft(form);
    if (!savedAt) {
      toast.error("Couldn’t save draft", { description: "Your browser blocked saving." });
      return;
    }
    setDraft({ form, savedAt });
    toast.success("Draft saved", { description: "Open New order on this browser to continue" });
  };

  const reset = () => {
    clearNewOrderDraft();
    setDraft(null);
    setForm(withEnabledMethod(EMPTY_NEW_ORDER, options));
    setCouponCode("");
    setErrors({});
  };

  const create = () => {
    if (isCreating || coupon.isChecking) return;
    const couponFailed = !!form.coupon.trim() && lines.length > 0 && !coupon.ok;
    const nextErrors = validateNewOrder(form, { lines, zone, district, area, couponFailed });
    setErrors(nextErrors);

    if (Object.values(nextErrors).some(Boolean)) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    startCreating(async () => {
      const result = await createOrderAction(newOrderPayload(form, { lines, district, area, couponCode }));
      if (!result.success || !result.data) {
        toast.error("Couldn’t create order", { description: result.message });
        return;
      }
      setCreated({
        id: result.data.id,
        orderNumber: result.data.orderNumber,
        summary: `${form.name.trim()} · from ${form.source === "phone" ? "phone call" : sourceName(form)}`,
        amount: `${formatTaka(result.data.total)} · ${plural(totals.units, "item")}`,
        payment: paymentOutcome(totals),
      });
      reset();
    });
  };

  return {
    options,
    form,
    errors,
    update,
    customer,
    applySavedAddress,
    district,
    area,
    changeAddress,
    changeLocation,
    zone,
    lines,
    setQuantity,
    chooseMethod,
    coupon: { ...coupon, code: couponCode },
    updateCoupon,
    applyCoupon,
    totals,
    draftSavedAt: draft?.savedAt ?? null,
    saveDraft,
    create,
    isCreating,
    created,
    closeCreated: () => setCreated(null),
  };
}

export type NewOrder = ReturnType<typeof useNewOrder>;
