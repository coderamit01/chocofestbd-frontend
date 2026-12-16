"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { saveAdminNoteAction } from "@/actions/order.actions";
import { Button } from "@/components/ui/button";
import { formStyles } from "@/lib/form-styles";
import { cn } from "@/lib/utils";

export function OrderStaffNote({ orderId, adminNote }: { orderId: string; adminNote: string | null }) {
  const [note, setNote] = useState(adminNote ?? "");
  const [saved, setSaved] = useState(adminNote ?? "");
  const [isSaving, startSaving] = useTransition();
  const dirty = note.trim() !== saved.trim();

  const save = () =>
    startSaving(async () => {
      const result = await saveAdminNoteAction(orderId, note);
      if (!result.success) {
        toast.error("Couldn’t save note", { description: result.message });
        return;
      }
      setSaved(note);
      toast.success("Note saved", { description: "Admin note updated" });
    });

  return (
    <div className={cn(formStyles.field, "mb-5")}>
      <label className={formStyles.label} htmlFor="staff-note">
        Add a staff note
      </label>
      <textarea
        id="staff-note"
        value={note}
        maxLength={1000}
        onChange={(event) => setNote(event.target.value)}
        placeholder="Visible to staff only"
        className={cn(formStyles.textarea, "min-h-18")}
      />
      <div className="flex items-center justify-between">
        <span className={formStyles.hint}>{dirty ? "Unsaved changes" : saved ? "Saved" : "Only staff can see this"}</span>
        <Button variant={dirty ? "dark" : "soft"} size="sm" disabled={!dirty || isSaving} onClick={save}>
          {isSaving ? "Saving…" : "Save note"}
        </Button>
      </div>
    </div>
  );
}
