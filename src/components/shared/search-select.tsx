"use client";

import { Combobox } from "@base-ui/react/combobox";
import { Icon } from "@/components/shared/icon";
import { formStyles } from "@/lib/form-styles";
import { cn } from "@/lib/utils";

export type SearchSelectOption<T extends string> = {
  value: T;
  label: string;
  note?: string;
  disabled?: boolean;
};

type SearchSelectProps<T extends string> = {
  options: SearchSelectOption<T>[];
  value: T | "";
  onChange: (value: T) => void;
  id?: string;
  placeholder?: string;
  searchPlaceholder?: string;
  invalid?: boolean;
  disabled?: boolean;
};

export function SearchSelect<T extends string>({
  options,
  value,
  onChange,
  id,
  placeholder = "Select",
  searchPlaceholder = "Search…",
  invalid,
  disabled,
}: SearchSelectProps<T>) {
  const selected = options.find((option) => option.value === value) ?? null;

  return (
    <Combobox.Root
      items={options}
      value={selected}
      onValueChange={(option) => option && onChange(option.value)}
      isItemEqualToValue={(a, b) => a.value === b.value}
      disabled={disabled}
    >
      <Combobox.Trigger
        id={id}
        aria-invalid={invalid || undefined}
        className={cn(
          formStyles.input,
          "select-chevron flex cursor-pointer items-center pr-[38px] text-left focus-visible:border-brand data-popup-open:border-brand data-popup-open:bg-surface"
        )}
      >
        {selected ? <span className="truncate">{selected.label}</span> : <span className="text-ink-4">{placeholder}</span>}
      </Combobox.Trigger>
      <Combobox.Portal>
        <Combobox.Positioner sideOffset={6} collisionPadding={12} className="isolate z-60 outline-none">
          <Combobox.Popup className="flex max-h-[min(420px,var(--available-height))] w-(--anchor-width) flex-col overflow-hidden rounded-[14px] bg-surface text-ink shadow-pop outline-none">
            <div className="relative flex flex-none items-center border-b border-dashed border-line-dash p-2">
              <Icon name="search" size={16} strokeWidth={1.8} className="pointer-events-none absolute left-5 text-ink-3" />
              <Combobox.Input
                placeholder={searchPlaceholder}
                aria-label={searchPlaceholder}
                className={cn(formStyles.input, "h-9.5 pl-9 max-[900px]:text-base")}
              />
            </div>
            <Combobox.Empty className="text-[13px] text-ink-3 not-empty:px-4 not-empty:py-5 not-empty:text-center">No match found</Combobox.Empty>
            <Combobox.List className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-1.5 outline-none data-empty:p-0">
              {(option: SearchSelectOption<T>) => (
                <Combobox.Item
                  key={option.value}
                  value={option}
                  disabled={option.disabled}
                  className="flex cursor-pointer items-center gap-2.5 rounded-[9px] px-3 py-2.5 text-sm leading-[1.2] outline-none select-none data-disabled:cursor-not-allowed data-disabled:opacity-60 data-highlighted:bg-surface-2 data-selected:font-medium"
                >
                  <span className="min-w-0 flex-1">{option.label}</span>
                  {option.note && <span className="text-xs text-ink-3">{option.note}</span>}
                  <Combobox.ItemIndicator>
                    <Icon name="check" size={17} strokeWidth={2} className="text-ink-3" />
                  </Combobox.ItemIndicator>
                </Combobox.Item>
              )}
            </Combobox.List>
          </Combobox.Popup>
        </Combobox.Positioner>
      </Combobox.Portal>
    </Combobox.Root>
  );
}
