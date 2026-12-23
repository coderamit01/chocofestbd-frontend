"use client";

import { Suspense, use } from "react";
import Link from "next/link";
import { Icon } from "@/components/shared/icon";
import { Button, buttonVariants } from "@/components/ui/button";
import { COURIER_NAMES, COURIER_SENDABLE_STATUSES, COURIER_SETTINGS_PATH } from "@/config/couriers";
import { useCourierBooking } from "@/hooks/use-courier-booking";
import { formStyles } from "@/lib/form-styles";
import { fullAddress, isBangla, methodLabel, money } from "@/lib/order-display";
import { cn, formatPhone } from "@/lib/utils";
import type { CourierBookingData, CourierSendOptions } from "@/types/courier";
import type { OrderDetail } from "@/types/order";
import { KeyValues } from "../order-detail/detail-card";
import { CourierChargeSummary } from "./courier-charge-summary";
import { CourierFraudCheck } from "./courier-fraud-check";
import { CourierPicker } from "./courier-picker";
import { PathaoFields } from "./pathao-fields";

const WARNING_HINT = "text-[12.5px] text-[#8f5a00]";

function RecipientSummary({ order }: { order: OrderDetail }) {
  const address = fullAddress(order);

  return (
    <KeyValues
      className="text-[13.5px] [&_dd]:leading-[1.45]"
      rows={[
        { label: "Invoice", value: order.orderNumber, className: "tabular-nums" },
        {
          label: "Recipient",
          value: (
            <>
              {order.recipientName} · <span className="tabular-nums">{formatPhone(order.recipientPhone)}</span>
            </>
          ),
          className: cn(isBangla(order.recipientName) && "font-bengali"),
        },
        { label: "Address", value: address, className: cn("wrap-break-word", isBangla(address) && "font-bengali") },
      ]}
    />
  );
}

function BookingSkeleton() {
  return (
    <div aria-busy="true" className="flex flex-col gap-4">
      <span className="skel h-14 rounded-[12px]" />
      <span className="skel h-[86px] rounded-[12px]" />
      <span className="skel h-24 rounded-[12px]" />
      <span className="skel h-10 rounded-[10px]" />
    </div>
  );
}

function CouriersOff() {
  return (
    <div className="flex flex-col items-start gap-3">
      <p className="m-0 text-sm text-ink-2">No courier is turned on yet. Set up Steadfast or Pathao first.</p>
      <Link href={COURIER_SETTINGS_PATH} className={buttonVariants({ variant: "soft", size: "sm" })}>
        Courier settings
      </Link>
    </div>
  );
}

const bookingHint = (sendable: boolean, isPathao: boolean, sandbox: boolean) => {
  if (!sendable) return "Confirm the order first, then book the parcel.";
  if (!isPathao) return "Creates the parcel in your Steadfast account. It starts “In review”.";
  if (sandbox) return "Pathao is in sandbox mode, so this only creates a test booking.";
  return "Creates the order in your Pathao merchant account. Pathao picks up from the store above.";
};

type CourierBookingFormProps = { order: OrderDetail; booking: CourierBookingData };

export function CourierBookingForm(props: CourierBookingFormProps) {
  return (
    <Suspense fallback={<BookingSkeleton />}>
      <BookingOptions {...props} />
    </Suspense>
  );
}

function BookingOptions({ order, booking }: CourierBookingFormProps) {
  const { options, error } = use(booking.options);

  if (!options) return <p className="m-0 text-sm text-danger">{error}</p>;
  return <BookingForm order={order} options={options} fraudCheck={booking.fraudCheck} />;
}

type BookingFormProps = { order: OrderDetail; options: CourierSendOptions; fraudCheck: CourierBookingData["fraudCheck"] };

function BookingForm({ order, options, fraudCheck }: BookingFormProps) {
  const booking = useCourierBooking(order.id, order.customerNote, options);
  const { form, update, cod, codInvalid, noteTooLong, noteMax } = booking;

  if (!form.courier) return <CouriersOff />;

  const isPathao = form.courier === "PATHAO";
  const sendable = COURIER_SENDABLE_STATUSES.includes(order.status);
  const paymentUnverified = order.paymentMethod !== "COD" && order.paymentStatus === "UNPAID" && cod < Math.round(money(order.total));

  return (
    <div className="flex flex-col gap-4">
      <CourierPicker value={form.courier} enabled={options.enabled} onChange={(courier) => update({ courier })} />
      {options.enabled.STEADFAST && <CourierFraudCheck check={fraudCheck} />}
      <RecipientSummary order={order} />

      {isPathao && options.pathao?.error && <p className="m-0 text-[12.5px] text-danger">{options.pathao.error}</p>}
      {isPathao && (
        <PathaoFields
          form={form}
          update={update}
          locations={booking.locations}
          weightInvalid={booking.weightInvalid}
          quantityInvalid={booking.quantityInvalid}
        />
      )}

      <div className={formStyles.field}>
        <label className={formStyles.label} htmlFor="courier-cod">
          Collect on delivery (COD)
        </label>
        <div className={formStyles.inputGroup}>
          <span className={formStyles.groupAddon}>৳</span>
          <input
            id="courier-cod"
            inputMode="numeric"
            value={form.cod}
            aria-invalid={codInvalid || undefined}
            onChange={(event) => update({ cod: event.target.value })}
            className={cn(formStyles.groupInput, "tabular-nums")}
          />
        </div>
        {codInvalid && <span className={formStyles.error}>Enter 0 or more.</span>}
        {!codInvalid && paymentUnverified && (
          <span className={WARNING_HINT}>{methodLabel(order.paymentMethod)} payment isn’t verified yet. Verify it first before lowering COD.</span>
        )}
      </div>

      <div className={formStyles.field}>
        <div className="flex items-center justify-between">
          <label className={formStyles.label} htmlFor="courier-note">
            Note for rider
          </label>
          <span className={noteTooLong ? formStyles.error : cn(formStyles.hint, "tabular-nums")}>
            {form.note.length}/{noteMax}
          </span>
        </div>
        <textarea
          id="courier-note"
          value={form.note}
          aria-invalid={noteTooLong || undefined}
          onChange={(event) => update({ note: event.target.value })}
          className={cn(formStyles.textarea, "min-h-15")}
        />
        {!isPathao && /[{};<>$]/.test(form.note) && <span className={WARNING_HINT}>Steadfast replaces {"{ } ; < > $"} with spaces.</span>}
      </div>

      <CourierChargeSummary isPathao={isPathao} quote={booking.quote} cod={codInvalid ? null : cod} />

      <Button className="w-full" onClick={booking.send} disabled={!sendable || booking.invalid || booking.isSending}>
        <Icon name="truck" size={17} strokeWidth={1.8} />
        {booking.isSending ? "Booking…" : `Book on ${COURIER_NAMES[form.courier]}`}
      </Button>
      <span className="text-center text-xs text-ink-3">{bookingHint(sendable, isPathao, options.pathao?.environment === "sandbox")}</span>
    </div>
  );
}
