"use client";

import { useEffect, useRef, useState } from "react";
import type { Editor } from "tinymce";
import { cn } from "@/lib/utils";
import { RICH_TEXT_EDITOR } from "@/config/rich-text-editor";

type RichTextEditorProps = {
  /** Starting HTML. Read once on mount: give the editor a new `key` to load different content. */
  value: string;
  onChange: (html: string) => void;
  /** Accessible name for the editing area. */
  label: string;
  minHeight?: number;
  invalid?: boolean;
  className?: string;
};

/** Loads TinyMCE and its skins from the bundle (self-hosted, no CDN or API key). Runs in the browser only. */
async function loadTinyMce() {
  const { default: tinymce } = await import("tinymce");
  // The skin and plugin files register themselves on the global `tinymce`, so they load after it.
  await Promise.all([
    import("tinymce/models/dom/model"),
    import("tinymce/themes/silver"),
    import("tinymce/icons/default"),
    import("tinymce/skins/ui/oxide/skin.js"),
    import("tinymce/skins/ui/oxide/content.js"),
    import("tinymce/skins/content/default/content.js"),
    import("tinymce/plugins/advlist"),
    import("tinymce/plugins/autolink"),
    import("tinymce/plugins/autoresize"),
    import("tinymce/plugins/code"),
    import("tinymce/plugins/fullscreen"),
    import("tinymce/plugins/link"),
    import("tinymce/plugins/lists"),
    import("tinymce/plugins/searchreplace"),
    import("tinymce/plugins/table"),
    import("tinymce/plugins/wordcount"),
  ]);
  return tinymce;
}

export function RichTextEditor({ value, onChange, label, minHeight = 320, invalid, className }: RichTextEditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const onChangeRef = useRef(onChange);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  useEffect(() => {
    const target = textareaRef.current;
    if (!target) return;

    let editor: Editor | undefined;
    let cancelled = false;

    loadTinyMce().then(async (tinymce) => {
      if (cancelled) return;
      [editor] = await tinymce.init({
        ...RICH_TEXT_EDITOR,
        target,
        min_height: minHeight,
        iframe_aria_text: label,
        setup: (instance) => {
          // The textarea already holds the starting HTML, so TinyMCE loads it itself
          instance.on("init", () => setReady(true));
          // Keep the form in sync as the admin types, pastes, undoes or formats
          instance.on("input change undo redo ExecCommand", () => onChangeRef.current(instance.getContent()));
        },
      });
      // Unmounted while TinyMCE was starting up
      if (cancelled) editor?.remove();
    });

    return () => {
      cancelled = true;
      editor?.remove();
    };
  }, [label, minHeight]);

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[12px] border bg-surface [&_.tox-tinymce]:rounded-none [&_.tox-tinymce]:border-0",
        invalid ? "border-danger" : "border-input",
        className
      )}
      style={{ minHeight }}
    >
      {!ready && (
        <div className="absolute inset-0 flex items-center justify-center text-[13px] text-ink-3">Loading editor…</div>
      )}
      <textarea ref={textareaRef} aria-label={label} defaultValue={value} className="invisible" />
    </div>
  );
}
