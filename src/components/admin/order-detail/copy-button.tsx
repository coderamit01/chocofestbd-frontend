"use client";

import { Icon } from "@/components/shared/icon";
import { Button } from "@/components/ui/button";
import { copyWithToast } from "@/lib/clipboard";

export function CopyButton({ value, label }: { value: string; label: string }) {
  return (
    <Button variant="ghost" size="icon-sm" className="size-7" aria-label={label} onClick={() => copyWithToast(value)}>
      <Icon name="copy" size={17} strokeWidth={1.8} />
    </Button>
  );
}
