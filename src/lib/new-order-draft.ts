import { NEW_ORDER_DRAFT_KEY } from "@/config/new-order";
import { EMPTY_NEW_ORDER } from "@/lib/new-order";
import type { NewOrderForm } from "@/types/new-order";

export type NewOrderDraft = { form: NewOrderForm; savedAt: number };

export function readNewOrderDraft(): NewOrderDraft | null {
  try {
    const stored = JSON.parse(localStorage.getItem(NEW_ORDER_DRAFT_KEY) ?? "null") as Partial<NewOrderDraft> | null;
    if (!stored?.form || !stored.savedAt || !Array.isArray(stored.form.lines)) return null;
    return { form: { ...EMPTY_NEW_ORDER, ...stored.form }, savedAt: stored.savedAt };
  } catch {
    return null;
  }
}

export function saveNewOrderDraft(form: NewOrderForm): number | null {
  const savedAt = Date.now();
  try {
    localStorage.setItem(NEW_ORDER_DRAFT_KEY, JSON.stringify({ form, savedAt }));
    return savedAt;
  } catch {
    return null;
  }
}

export function clearNewOrderDraft() {
  try {
    localStorage.removeItem(NEW_ORDER_DRAFT_KEY);
  } catch {
    return;
  }
}
