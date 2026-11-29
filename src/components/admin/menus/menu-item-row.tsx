import { Icon } from "@/components/shared/icon";
import { ToggleSwitch } from "@/components/shared/toggle-switch";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { MENU_TYPE_LABELS, MENU_TYPE_STYLES } from "@/config/menus";
import { hasBengali } from "@/lib/bengali";
import { cn } from "@/lib/utils";
import type { MenuItem } from "@/types/menu";

const squareButton = cn(buttonVariants({ variant: "square", size: "icon-md" }), "rounded-[9px]");
const moveButton = cn(buttonVariants({ variant: "ghost", size: "icon-sm" }), "h-5.5 w-6.5");
const nestButton = buttonVariants({ variant: "ghost", size: "icon-sm" });

type MenuItemRowProps = {
  item: MenuItem;
  isFirst: boolean;
  isLast: boolean;
  canNest: boolean;
  missingCategory: boolean;
  hasError: boolean;
  onMove: (direction: -1 | 1) => void;
  onNest: () => void;
  onToggle: (visible: boolean) => void;
  onEdit: () => void;
  onRemove: () => void;
};

export function MenuItemRow({
  item,
  isFirst,
  isLast,
  canNest,
  missingCategory,
  hasError,
  onMove,
  onNest,
  onToggle,
  onEdit,
  onRemove,
}: MenuItemRowProps) {
  const isChild = canNest && item.level === 1;
  const nestLabel = isChild ? "Move out of dropdown" : "Make sub-item of the item above";

  return (
    <li
      className={cn(
        "relative flex items-center gap-2.5 rounded-[14px] bg-surface py-2 pr-2.5 pl-2 shadow-[inset_0_0_0_1px_var(--line)] transition-shadow hover:shadow-[inset_0_0_0_1px_var(--line-2),0_2px_8px_rgb(34_21_16/5%)]",
        isChild &&
          "ml-11 bg-surface-2/50 before:absolute before:-top-2 before:bottom-1/2 before:-left-6.5 before:w-4.5 before:rounded-bl-lg before:border-b-[1.5px] before:border-l-[1.5px] before:border-dashed before:border-line-dash",
        !item.visible && "opacity-55",
        hasError && "shadow-[inset_0_0_0_1.5px_var(--danger)]"
      )}
    >
      <span className="flex text-ink-4" aria-hidden="true">
        <Icon name="grip" size={16} strokeWidth={1.8} />
      </span>
      <span className="flex flex-col">
        <button type="button" aria-label="Move up" disabled={isFirst} onClick={() => onMove(-1)} className={moveButton}>
          <Icon name="chevronUp" size={14} strokeWidth={1.8} className="size-3.5" />
        </button>
        <button type="button" aria-label="Move down" disabled={isLast} onClick={() => onMove(1)} className={moveButton}>
          <Icon name="chevronDown" size={14} strokeWidth={1.8} className="size-3.5" />
        </button>
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-[3px]">
        <span className="flex min-w-0 items-center gap-2">
          <b className={cn("truncate text-sm leading-[1.3] font-semibold text-ink", hasBengali(item.label) && "font-bengali")}>{item.label}</b>
          {item.badge && (
            <Badge variant="brand" size="sm">
              {item.badge}
            </Badge>
          )}
          {item.newTab && (
            <span className="text-ink-3" title="Opens in a new tab">
              <Icon name="external" size={13} strokeWidth={1.8} />
            </span>
          )}
          {missingCategory && (
            <Badge variant="danger" size="sm">
              Category removed
            </Badge>
          )}
        </span>
        <span className="flex items-center gap-2 truncate text-xs text-ink-3">
          <span className={cn("flex-none rounded-[6px] px-[7px] py-0.5 text-[11px] leading-[1.4] font-semibold", MENU_TYPE_STYLES[item.type])}>
            {MENU_TYPE_LABELS[item.type]}
          </span>
          <span className="truncate">{item.url}</span>
        </span>
      </span>
      {canNest && (
        <button
          type="button"
          aria-label={nestLabel}
          title={nestLabel}
          disabled={!isChild && isFirst}
          onClick={onNest}
          className={nestButton}
        >
          <Icon name={isChild ? "outdent" : "indent"} size={16} strokeWidth={1.8} className="size-4" />
        </button>
      )}
      <span title="Visible on website" className="flex">
        <ToggleSwitch ariaLabel={`Visible: ${item.label}`} checked={item.visible} onChange={onToggle} />
      </span>
      <button type="button" aria-label={`Edit ${item.label}`} onClick={onEdit} className={squareButton}>
        <Icon name="edit" size={16} strokeWidth={1.8} className="size-4" />
      </button>
      <button type="button" aria-label={`Remove ${item.label}`} onClick={onRemove} className={squareButton}>
        <Icon name="trash" size={16} strokeWidth={1.8} className="size-4" />
      </button>
    </li>
  );
}
