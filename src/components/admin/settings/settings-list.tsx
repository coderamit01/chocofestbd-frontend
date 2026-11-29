import type { ReactNode } from "react";
import { Icon } from "@/components/shared/icon";
import { Button } from "@/components/ui/button";
import { formStyles } from "@/lib/form-styles";
import { SettingsEyebrow } from "./settings-field";

type SettingsListProps<T> = {
  label: string;
  hint?: string;
  items: T[];
  max: number;
  addLabel: string;
  error?: string;
  createItem: () => T;
  onChange: (items: T[]) => void;
  children: (item: T, update: (patch: Partial<T>) => void, index: number) => ReactNode;
};

const move = <T,>(items: T[], from: number, to: number) => {
  const next = [...items];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
};

export function SettingsList<T>({ label, hint, items, max, addLabel, error, createItem, onChange, children }: SettingsListProps<T>) {
  const update = (index: number) => (patch: Partial<T>) =>
    onChange(items.map((item, position) => (position === index ? { ...item, ...patch } : item)));

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-col gap-1">
          <SettingsEyebrow>{label}</SettingsEyebrow>
          {hint && <span className={formStyles.hint}>{hint}</span>}
        </div>
        <span className="text-xs text-ink-3 tabular-nums">
          {items.length} / {max}
        </span>
      </div>

      {items.map((item, index) => (
        <div key={index} className="flex items-start gap-3 rounded-[14px] bg-surface-2 px-4 py-3.5 max-[900px]:flex-col">
          <div className="flex min-w-0 flex-1 flex-wrap items-start gap-3">{children(item, update(index), index)}</div>
          <div className="flex flex-none items-center gap-1.5 pt-[27px] max-[900px]:pt-0">
            <Button
              variant="square"
              size="icon-md"
              aria-label={`Move ${label.toLowerCase()} item ${index + 1} up`}
              disabled={index === 0}
              onClick={() => onChange(move(items, index, index - 1))}
            >
              <Icon name="arrowUp" size={16} strokeWidth={1.8} />
            </Button>
            <Button
              variant="square"
              size="icon-md"
              aria-label={`Move ${label.toLowerCase()} item ${index + 1} down`}
              disabled={index === items.length - 1}
              onClick={() => onChange(move(items, index, index + 1))}
            >
              <Icon name="arrowDown" size={16} strokeWidth={1.8} />
            </Button>
            <Button
              variant="square"
              size="icon-md"
              aria-label={`Remove ${label.toLowerCase()} item ${index + 1}`}
              onClick={() => onChange(items.filter((_, position) => position !== index))}
            >
              <Icon name="trash" size={16} strokeWidth={1.8} />
            </Button>
          </div>
        </div>
      ))}

      {error && <span className={formStyles.error}>{error}</span>}

      <Button
        variant="outline"
        size="sm"
        className="self-start"
        disabled={items.length >= max}
        onClick={() => onChange([...items, createItem()])}
      >
        <Icon name="plus" size={16} strokeWidth={1.8} />
        {addLabel}
      </Button>
    </div>
  );
}
