import Link from "next/link";
import { SettingsTile } from "@/components/admin/settings/settings-field";
import { Icon } from "@/components/shared/icon";
import { buttonVariants } from "@/components/ui/button";
import type { MenuStoreDetails } from "@/types/menu";

type MenuSettingsSourceProps = { store: MenuStoreDetails; canEditSettings: boolean };

export function MenuSettingsSource({ store, canEditSettings }: MenuSettingsSourceProps) {
  const rows: { label: string; value: string; numeric?: boolean }[] = [
    { label: "Footer text", value: store.footerText },
    { label: "Phone", value: store.phone, numeric: true },
    { label: "WhatsApp", value: store.whatsapp, numeric: true },
    { label: "Email", value: store.email },
    { label: "Address", value: store.address },
    { label: "Hours", value: store.hours },
  ];

  return (
    <section className="flex flex-col gap-3.5 rounded-xl bg-card px-6 py-5.5 max-[900px]:p-4.5">
      <div className="flex items-center gap-2.5">
        <SettingsTile icon="settings" tone="sky" iconSize={18} />
        <div className="flex flex-col gap-0.5">
          <h3 className="font-heading text-[15px] leading-[1.3] font-semibold text-ink">From Settings</h3>
          <span className="text-xs text-ink-3">Not edited here</span>
        </div>
      </div>
      <p className="text-[12.5px] text-ink-3">
        The footer text under the logo and the contact column come from <b className="text-ink-2">Settings → General</b>.
      </p>
      <div className="flex flex-col gap-2.5 rounded-[14px] bg-surface-2 p-3.5">
        {rows.map((row) => (
          <div key={row.label}>
            <span className="text-xs text-ink-3">{row.label}</span>
            <p className={`mt-0.5 text-[13.5px] leading-[1.45] text-ink ${row.numeric ? "tabular-nums" : ""}`}>{row.value || "—"}</p>
          </div>
        ))}
      </div>
      {canEditSettings && (
        <Link href="/admin/settings" className={buttonVariants({ variant: "soft", size: "sm", className: "self-start" })}>
          <Icon name="edit" size={15} strokeWidth={1.8} />
          Edit in Settings
        </Link>
      )}
    </section>
  );
}
