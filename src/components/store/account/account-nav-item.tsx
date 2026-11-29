import Link from "next/link";
import { cn } from "cn";
import { Icon, type IconName } from "@/components/shared/icon";

type AccountNavItemProps = {
  label: string;
  icon: IconName;
  href?: string;
  count?: number;
  active?: boolean;
  disabled?: boolean;
  onClick?: () => void;
};

const ITEM_CLASS =
  "flex h-[46px] items-center gap-3 rounded-[12px] border-0 bg-transparent px-3 text-left font-sans text-sm leading-none font-medium text-[#3f3531] no-underline hover:bg-[#faf6f3] hover:text-[#3f3531] disabled:cursor-wait disabled:opacity-60 max-[900px]:h-10 max-[900px]:flex-none max-[900px]:text-[13px]";

export function AccountNavItem({ href, label, icon, count, active, disabled, onClick }: AccountNavItemProps) {
  const content = (
    <>
      <Icon name={icon} size={18} strokeWidth={1.8} />
      {label}
      {Boolean(count) && (
        <b className="ml-auto flex h-[22px] min-w-[22px] items-center justify-center rounded-full bg-brand px-1.5 text-[11.5px] text-white">
          {count}
        </b>
      )}
    </>
  );

  if (!href) {
    return (
      <button type="button" onClick={onClick} disabled={disabled} className={cn(ITEM_CLASS, "cursor-pointer")}>
        {content}
      </button>
    );
  }

  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        ITEM_CLASS,
        active && "bg-brand-50 font-semibold text-brand-text hover:bg-brand-50 hover:text-brand-text",
      )}
    >
      {content}
    </Link>
  );
}
