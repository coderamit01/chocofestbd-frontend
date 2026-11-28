import { cn } from "cn";
import { storeCardClass } from "@/components/store/ui/store-card";
import { TextLink } from "@/components/store/ui/text-link";
import { addressIcon, addressLine, addressTitle } from "@/lib/store-account";
import { formatPhone } from "@/lib/utils";
import type { SavedAddress } from "@/types/store-account";
import { StatusPill } from "./status-pill";

type AddressCardProps = {
  address: SavedAddress;
  busy: boolean;
  onEdit: () => void;
  onMakeDefault: () => void;
  onDelete: () => void;
};

export function AddressCard({ address, busy, onEdit, onMakeDefault, onDelete }: AddressCardProps) {
  const title = addressTitle(address);

  return (
    <div
      className={storeCardClass(
        cn(
          "flex flex-col gap-1.5 text-[13.5px] text-ink-2",
          address.isDefault && "border-brand shadow-[0_0_0_3px_rgba(238,86,21,0.1)]",
        ),
      )}
    >
      <div className="flex items-center justify-between">
        <b className="text-[15px] text-ink">
          {addressIcon(address.label)} {title}
        </b>
        {address.isDefault && <StatusPill tone="on">Default</StatusPill>}
      </div>
      <span>
        {address.recipientName} · {formatPhone(address.recipientPhone)}
      </span>
      <span>{addressLine(address)}</span>
      <div className="flex items-center gap-4">
        <TextLink aria-label={`Edit ${title} address`} onClick={onEdit} disabled={busy}>
          Edit
        </TextLink>
        {!address.isDefault && (
          <TextLink onClick={onMakeDefault} disabled={busy}>
            Set as default
          </TextLink>
        )}
        <TextLink aria-label={`Delete ${title} address`} onClick={onDelete} disabled={busy}>
          Delete
        </TextLink>
      </div>
    </div>
  );
}
