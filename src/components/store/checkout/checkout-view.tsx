"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, useWatch, type FieldErrors } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { useCouponForm } from "@/components/store/cart/use-coupon-form";
import { CheckoutAuthBanner } from "@/components/store/checkout/checkout-auth-banner";
import { CheckoutErrorBanner } from "@/components/store/checkout/checkout-error-banner";
import { CheckoutMessage } from "@/components/store/checkout/checkout-message";
import { CheckoutSection } from "@/components/store/checkout/checkout-section";
import { CheckoutStickyBar } from "@/components/store/checkout/checkout-sticky-bar";
import { CheckoutSummary, type CheckoutSummaryProps } from "@/components/store/checkout/checkout-summary";
import { ContactAddressForm, type AddressField } from "@/components/store/checkout/contact-address-form";
import { DeliveryOptions } from "@/components/store/checkout/delivery-options";
import { PaymentMethods } from "@/components/store/checkout/payment-methods";
import { PlaceOrderPanel } from "@/components/store/checkout/place-order-panel";
import { SummaryToggle } from "@/components/store/checkout/summary-toggle";
import { useDistrictAreas } from "@/components/store/checkout/use-district-areas";
import { useOrderPreview } from "@/components/store/checkout/use-order-preview";
import { EMPTY_CHECKOUT_VALUES } from "@/config/store-checkout";
import { cartActions, useStoreCart } from "@/hooks/use-store-cart";
import { authClient } from "@/lib/auth-client";
import { cartTotals, firstName, toCheckoutItems } from "@/lib/store-cart";
import { accountEmail, apiErrorDetail, orderAmounts, resolveZone, toFormErrors } from "@/lib/store-checkout";
import { tracking } from "@/lib/tracking";
import { formatTaka } from "@/lib/utils";
import {
  CHECKOUT_FIELD_LABELS,
  checkoutSchema,
  isValidPhone,
  type CheckoutData,
  type CheckoutField,
  type CheckoutValues,
} from "@/lib/validations/checkout";
import { checkoutApi } from "@/services/store-checkout.client";
import type { DeliveryZone, PaymentMethodId, PaymentOption } from "@/types/store-checkout";

const FIELDS = Object.keys(CHECKOUT_FIELD_LABELS) as CheckoutField[];

const attentionText = (count: number) => `${count} field${count > 1 ? "s need" : " needs"} attention`;

type CheckoutViewProps = {
  zones: DeliveryZone[];
  payments: PaymentOption[];
  message: string;
  districts: string[];
};

export function CheckoutView({ zones, payments, message, districts }: CheckoutViewProps) {
  const router = useRouter();
  const cart = useStoreCart();
  const { data: session } = authClient.useSession();
  const user = session?.user ?? null;
  const summaryId = useId();
  const prefilledFor = useRef<string | null>(null);
  const checkoutTracked = useRef(false);
  const [summaryOpen, setSummaryOpen] = useState(false);
  const [known, setKnown] = useState(false);
  const [busy, setBusy] = useState(false);

  const { control, handleSubmit, setValue, getValues, reset, setError, clearErrors, formState } = useForm<
    CheckoutValues,
    unknown,
    CheckoutData
  >({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { ...EMPTY_CHECKOUT_VALUES, paymentMethod: payments[0]?.id ?? EMPTY_CHECKOUT_VALUES.paymentMethod },
    mode: "onSubmit",
    reValidateMode: "onSubmit",
  });
  const values = useWatch({ control }) as CheckoutValues;

  useEffect(() => {
    if (checkoutTracked.current || !cart.ready || !cart.items.length) return;
    checkoutTracked.current = true;
    tracking.beginCheckout(
      cart.items.map(({ product, quantity }) => ({ id: product.id, name: product.name, price: product.price, quantity })),
    );
  }, [cart.ready, cart.items]);

  const zone = resolveZone(zones, cart.zone);
  const phone = isValidPhone(values.phone) ? values.phone : undefined;
  const areas = useDistrictAreas(values.district);
  const coupon = useCouponForm({ lines: cart.items, zone, phone });
  const { preview, error } = useOrderPreview({ lines: cart.items, zoneId: zone?.id, couponCode: cart.couponCode, phone });
  const amounts = orderAmounts(cartTotals(cart.items), zone, preview);
  const total = formatTaka(amounts.total);
  const method = payments.find((option) => option.id === values.paymentMethod);
  const errorFields = FIELDS.filter((field) => formState.errors[field]).map((field) => CHECKOUT_FIELD_LABELS[field]);

  useEffect(() => {
    if (cart.ready && !cart.items.length && !busy) router.replace("/cart");
  }, [busy, cart.items.length, cart.ready, router]);

  useEffect(() => {
    if (!user || prefilledFor.current === user.id) return;
    prefilledFor.current = user.id;

    const profile = { name: user.name ?? "", phone: user.phone ?? "", email: accountEmail(user.email) };
    checkoutApi
      .addresses()
      .then(({ data }) => data?.[0] ?? null)
      .catch(() => null)
      .then((address) => {
        const current = getValues();
        if (current.name || current.phone) return;
        if (!address) return reset({ ...current, ...profile });

        reset({
          ...current,
          email: profile.email,
          phone: address.recipientPhone,
          name: address.recipientName,
          district: address.district,
          area: address.area,
          address: address.address,
        });
        setKnown(true);
        const saved = zones.find((item) => item.id === address.deliveryZone?.id);
        if (saved) cartActions.setZone(saved);
      });
  }, [getValues, reset, user, zones]);

  const setFields = (patch: Partial<CheckoutValues>) => {
    const fields = Object.keys(patch) as (keyof CheckoutValues)[];
    fields.forEach((field) => setValue(field, patch[field] ?? ""));
    clearErrors(fields);
  };

  const changeField = (field: AddressField, value: string) => {
    if (field === "district") return setFields({ district: value, area: "" });
    setFields({ [field]: field === "phone" ? value.replace(/\D/g, "").slice(0, 11) : value });
  };

  const clearKnown = () => {
    setKnown(false);
    setFields({ district: "", area: "", address: "" });
  };

  const placeOrder = async (data: CheckoutData) => {
    if (busy) return;
    if (!zone) return toast.error("Choose a delivery option");

    setBusy(true);
    try {
      const { data: result } = await checkoutApi.placeOrder({
        items: toCheckoutItems(cart.items),
        shipping: {
          recipientName: data.name,
          recipientPhone: data.phone,
          address: data.address,
          district: data.district,
          area: data.area,
          deliveryZoneId: zone.id,
        },
        ...(data.email && { email: data.email }),
        ...(cart.couponCode && { couponCode: cart.couponCode }),
        ...(data.note.trim() && { customerNote: data.note.trim() }),
        paymentMethod: data.paymentMethod,
        ...(data.paymentMethod !== "COD" && {
          paymentSender: data.paymentSender,
          paymentTransactionId: data.paymentTransactionId.toUpperCase(),
        }),
        ...(user && !known && { saveAddress: true }),
      });
      if (!result) throw new Error("Order missing");

      cartActions.placeOrder({ order: result.order, estimatedDays: zone.estimatedDays, guest: !user, settled: false });
      router.push(`/checkout/success?order=${encodeURIComponent(result.order.orderNumber)}`);
    } catch (failure) {
      const fieldErrors = toFormErrors(failure);
      fieldErrors.forEach(({ name, message }) => setError(name, { type: "server", message }));
      toast.error(fieldErrors.length ? "Some details need attention" : "Couldn’t place your order", {
        description: fieldErrors.length ? attentionText(fieldErrors.length) : apiErrorDetail(failure),
      });
      setBusy(false);
    }
  };

  const rejectOrder = (errors: FieldErrors<CheckoutValues>) => {
    toast.error("Some details are missing", {
      description: attentionText(FIELDS.filter((field) => errors[field]).length),
    });
  };

  if (!cart.ready || !cart.items.length) return <div className="min-h-[60vh]" />;

  const summaryProps: CheckoutSummaryProps = {
    lines: cart.items,
    amounts,
    deliveryName: zone?.name,
    couponCode: cart.couponCode,
    couponInput: coupon.input,
    couponError: coupon.error,
    couponBusy: coupon.busy,
    error,
    onCouponInput: coupon.change,
    onApplyCoupon: coupon.apply,
    onRemoveCoupon: cartActions.removeCoupon,
  };

  const paymentSection = (
    <PaymentMethods
      options={payments}
      total={total}
      value={values.paymentMethod}
      fields={{ paymentSender: values.paymentSender, paymentTransactionId: values.paymentTransactionId }}
      errors={{
        paymentSender: formState.errors.paymentSender?.message,
        paymentTransactionId: formState.errors.paymentTransactionId?.message,
      }}
      onChange={(paymentMethod: PaymentMethodId) =>
        setFields({ paymentMethod, paymentSender: "", paymentTransactionId: "" })
      }
      onField={(field, value) => setFields({ [field]: value })}
    />
  );
  const placeLabel = busy ? "Placing your order…" : `Place order · ${total}`;
  const placeShort = busy ? "Placing…" : "Place order";

  return (
    <>
      <SummaryToggle
        open={summaryOpen}
        count={amounts.count}
        total={total}
        controls={summaryId}
        onToggle={() => setSummaryOpen((open) => !open)}
      />
      {summaryOpen && (
        <div id={summaryId} className="mb-3.5 hidden max-[900px]:block">
          <CheckoutSummary {...summaryProps} className="shadow-none" />
        </div>
      )}
      <div className="grid grid-cols-[minmax(0,1fr)_420px] items-start gap-6 max-[1180px]:grid-cols-1">
        <div className="flex min-w-0 flex-col gap-4">
          {errorFields.length > 0 && <CheckoutErrorBanner fields={errorFields} />}
          {!user && <CheckoutAuthBanner />}
          <CheckoutSection step={1} title="Contact & delivery address">
            <ContactAddressForm
              values={values}
              errors={formState.errors}
              welcomeName={known && user ? firstName(user.name) : null}
              districts={districts}
              areas={areas}
              onField={changeField}
              onClearKnown={clearKnown}
              onSubmit={handleSubmit(placeOrder, rejectOrder)}
            />
          </CheckoutSection>
          <CheckoutSection step={2} title="Delivery option" description="Pick your delivery zone">
            <DeliveryOptions zones={zones} value={zone?.id} onChange={cartActions.setZone} />
          </CheckoutSection>
          <div className="hidden max-[900px]:block">
            <CheckoutSection step={3} title="Payment">
              {paymentSection}
            </CheckoutSection>
            <CheckoutMessage message={message} className="mt-4" />
          </div>
        </div>
        <aside className="sticky top-[calc(var(--store-header-h)+16px)] flex flex-col gap-4 max-[1180px]:static max-[900px]:hidden">
          <CheckoutSummary {...summaryProps} />
          <CheckoutSection step={3} title="Payment" compact>
            {paymentSection}
          </CheckoutSection>
          <PlaceOrderPanel label={placeLabel} busy={busy} message={message} />
        </aside>
      </div>
      <CheckoutStickyBar paymentName={method?.title ?? ""} total={total} label={placeShort} busy={busy} />
    </>
  );
}
