"use client";

import { useMemo, useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { deletePageAction, refreshPagesAction, savePageAction } from "@/actions/page.actions";
import { FormCard } from "@/components/admin/product-form/form-card";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { Icon } from "@/components/shared/icon";
import { ImagePicker } from "@/components/shared/image-picker";
import { RichTextEditor } from "@/components/shared/rich-text-editor";
import { ToggleSwitch } from "@/components/shared/toggle-switch";
import { UnsavedChangesBar } from "@/components/shared/unsaved-changes-bar";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { PAGE_META_DESCRIPTION_MAX, PAGE_TITLE_MAX, PAGES_PATH, pageEditPath, storePagePath } from "@/config/pages";
import { STORE_SITE_URL } from "@/config/site";
import { useFreshForm } from "@/hooks/use-fresh-form";
import { hasBengali } from "@/lib/bengali";
import { formStyles } from "@/lib/form-styles";
import { htmlToText } from "@/lib/markdown";
import { generateSlug } from "@/lib/slug";
import { cn } from "@/lib/utils";
import { PageClient } from "@/services/page.client";
import type { Page, PageFormValues } from "@/types/page";

const SLUG_PATTERN = /^[\p{L}\p{M}\p{N}]+(?:-[\p{L}\p{M}\p{N}]+)*$/u;

const toValues = (page: Page | null): PageFormValues => ({
  title: page?.title ?? "",
  slug: page?.slug ?? "",
  content: page?.content ?? "",
  metaDescription: page?.metaDescription ?? "",
  isPublished: page?.isPublished ?? true,
});

type PageEditorProps = {
  page: Page | null;
  canDelete: boolean;
  savedLabel: string | null;
};

export function PageEditor(props: PageEditorProps) {
  const { formKey, resetOnLeave } = useFreshForm();
  return <PageEditorForm key={formKey} {...props} onCreated={resetOnLeave} />;
}

function PageEditorForm({ page, canDelete, savedLabel, onCreated }: PageEditorProps & { onCreated: () => void }) {
  const router = useRouter();
  const isNew = !page;
  const [baseline, setBaseline] = useState(() => toValues(page));
  const [values, setValues] = useState(baseline);
  const [slugTouched, setSlugTouched] = useState(!isNew);
  const [editorKey, setEditorKey] = useState(0);
  const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);
  const [removeThumbnail, setRemoveThumbnail] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [deleting, setDeleting] = useState(false);
  const [isSaving, startSaving] = useTransition();
  const [isDeleting, startDeleting] = useTransition();

  const slug = slugTouched ? values.slug : generateSlug(values.title);
  const fieldsDirty = useMemo(() => JSON.stringify({ ...values, slug }) !== JSON.stringify(baseline), [values, slug, baseline]);
  const thumbnailDirty = !!thumbnailFile || removeThumbnail;
  const dirty = fieldsDirty || thumbnailDirty;
  const currentThumbnail = removeThumbnail ? null : (page?.thumbnail ?? null);
  const savedPath = page ? storePagePath(page) : null;

  const set = (patch: Partial<PageFormValues>) => {
    setValues((current) => ({ ...current, ...patch }));
    setErrors((current) => {
      const next = { ...current };
      Object.keys(patch).forEach((key) => delete next[key]);
      return next;
    });
  };

  const validate = () => {
    const next: Record<string, string> = {};
    const title = values.title.trim();
    if (title.length < 2) next.title = title ? "Title must be at least 2 characters." : "Title is required.";
    if (!slug) next.slug = "Slug is required.";
    else if (!SLUG_PATTERN.test(slug)) next.slug = "Use letters, numbers and single hyphens.";
    if (values.isPublished && !htmlToText(values.content).trim()) next.content = "Add some content before publishing.";
    return next;
  };

  const save = () => {
    const problems = validate();
    if (Object.keys(problems).length) {
      setErrors(problems);
      toast.error("Can’t save yet", { description: "Fix the highlighted fields." });
      return;
    }

    const next: PageFormValues = { ...values, title: values.title.trim(), slug, metaDescription: values.metaDescription.trim() };

    startSaving(async () => {
      let pageId = page?.id ?? null;

      if (isNew || fieldsDirty) {
        const result = await savePageAction(pageId, next);

        if (!result.success) {
          const fieldErrors = result.fieldErrors ?? [];
          if (fieldErrors.length) setErrors(Object.fromEntries(fieldErrors.map((item) => [item.field.split(".")[0], item.message])));
          else if (/slug/i.test(result.message)) setErrors({ slug: result.message });
          toast.error("Couldn’t save page", { description: result.message });
          return;
        }

        pageId = result.data?.id ?? pageId;
      }

      if (pageId && thumbnailDirty) {
        try {
          if (thumbnailFile) await PageClient.uploadThumbnail(pageId, thumbnailFile);
          else await PageClient.removeThumbnail(pageId);
          await refreshPagesAction();
        } catch (error) {
          toast.error("Page saved, but the thumbnail didn’t update", { description: error instanceof Error ? error.message : "Please try again." });
        }
      }

      toast.success(isNew ? "Page created" : "Page saved", { description: next.title });

      if (isNew) {
        onCreated();
        router.replace(pageId ? pageEditPath(pageId) : PAGES_PATH);
        return;
      }

      setBaseline(next);
      setValues(next);
      setThumbnailFile(null);
      setRemoveThumbnail(false);
      setErrors({});
    });
  };

  const discard = () => {
    setValues(baseline);
    setSlugTouched(!isNew);
    setThumbnailFile(null);
    setRemoveThumbnail(false);
    setErrors({});
    setEditorKey((key) => key + 1);
  };

  const confirmDelete = () => {
    if (!page) return;
    startDeleting(async () => {
      const result = await deletePageAction(page.id);
      if (!result.success) {
        toast.error("Couldn’t delete page", { description: result.message });
        return;
      }
      toast.success("Page deleted", { description: page.title });
      router.replace(PAGES_PATH);
    });
  };

  const badge = values.isPublished ? { label: "Published", variant: "success" as const } : { label: "Hidden", variant: "warning" as const };

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-col gap-2">
          <Link href={PAGES_PATH} className="flex items-center gap-1.5 self-start text-[12.5px] text-ink-3">
            <Icon name="arrowLeft" size={16} strokeWidth={1.8} />
            Back to pages
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <h2 className={cn("font-heading text-2xl leading-[1.2] font-semibold text-ink", hasBengali(values.title) && "font-bengali")}>
              {values.title.trim() || "New page"}
            </h2>
            <Badge variant={badge.variant}>{badge.label}</Badge>
          </div>
          <p className="text-[12.5px] text-ink-3">{savedLabel ?? "Not saved yet"}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          {savedPath && page?.isPublished && (
            <a href={`${STORE_SITE_URL}${savedPath}`} target="_blank" rel="noreferrer" className={buttonVariants({ variant: "outline" })}>
              <Icon name="eye" size={17} strokeWidth={1.8} />
              View on site
            </a>
          )}
          {page && canDelete && (
            <Button variant="destructive-soft" onClick={() => setDeleting(true)}>
              <Icon name="trash" size={18} strokeWidth={1.8} />
              Delete
            </Button>
          )}
          <Button onClick={save} aria-busy={isSaving || undefined}>
            {isSaving ? "Saving…" : isNew ? "Create page" : "Save page"}
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap items-start gap-6">
        <div className="flex min-w-0 flex-[2_1_600px] flex-col gap-6">
          <FormCard title="Content">
            <div className="flex flex-col gap-5">
              <div className={formStyles.field}>
                <label htmlFor="pt" className={formStyles.label}>
                  Title<span className={formStyles.required}>*</span>
                </label>
                <input
                  id="pt"
                  value={values.title}
                  maxLength={PAGE_TITLE_MAX}
                  placeholder="e.g. About us"
                  aria-invalid={!!errors.title || undefined}
                  onChange={(event) => set({ title: event.target.value })}
                  className={cn(formStyles.input, hasBengali(values.title) && "font-bengali")}
                />
                {errors.title && <span className={formStyles.error}>{errors.title}</span>}
              </div>

              <div className={formStyles.field}>
                <label htmlFor="ps" className={formStyles.label}>
                  Address
                </label>
                <div className={formStyles.inputGroup}>
                  <span className={formStyles.groupAddon}>/</span>
                  <input
                    id="ps"
                    value={slug}
                    aria-invalid={!!errors.slug || undefined}
                    onChange={(event) => {
                      setSlugTouched(true);
                      set({ slug: event.target.value.toLowerCase().replace(/\s+/g, "-") });
                    }}
                    className={cn(formStyles.groupInput, "font-mono text-[13px]")}
                  />
                </div>
                {errors.slug ? (
                  <span className={formStyles.error}>{errors.slug}</span>
                ) : (
                  <span className={formStyles.hint}>Made from the title. Changing it breaks old links to this page.</span>
                )}
              </div>

              <div className={formStyles.field}>
                <span className={formStyles.label}>
                  Content<span className={formStyles.required}>*</span>
                </span>
                <RichTextEditor key={editorKey} value={values.content} onChange={(content) => set({ content })} label="Page content" minHeight={420} invalid={!!errors.content} />
                {errors.content ? (
                  <span className={formStyles.error}>{errors.content}</span>
                ) : (
                  <span className={formStyles.hint}>Headings become sections with their own table of contents on the website.</span>
                )}
              </div>
            </div>
          </FormCard>
        </div>

        <aside className="flex min-w-0 flex-[1_1_320px] flex-col gap-6">
          <FormCard title="Visibility">
            <ToggleSwitch
              checked={values.isPublished}
              onChange={(isPublished) => set({ isPublished })}
              label={<span className="order-last">Show on website</span>}
            />
            <p className={cn(formStyles.hint, "mt-3 block")}>Hidden pages can’t be opened on the website.</p>
          </FormCard>

          <FormCard
            title="Thumbnail"
            description="Shown at the top of the page and when it’s shared."
            aside={
              (thumbnailFile || currentThumbnail) && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setThumbnailFile(null);
                    setRemoveThumbnail(!!page?.thumbnail);
                  }}
                >
                  Remove
                </Button>
              )
            }
          >
            <ImagePicker
              label="Upload thumbnail"
              variant="zone"
              file={thumbnailFile}
              currentUrl={currentThumbnail}
              onChange={(file) => {
                setThumbnailFile(file);
                if (file) setRemoveThumbnail(false);
              }}
              className="aspect-video w-full rounded-[12px]"
            />
            <p className={cn(formStyles.hint, "mt-3 block")}>JPG, PNG, WebP or AVIF. 1200 × 630 works best.</p>
          </FormCard>

          <FormCard title="Search engines">
            <div className={formStyles.field}>
              <label htmlFor="pm" className={formStyles.label}>
                Meta description
              </label>
              <textarea
                id="pm"
                value={values.metaDescription}
                maxLength={PAGE_META_DESCRIPTION_MAX}
                aria-invalid={!!errors.metaDescription || undefined}
                onChange={(event) => set({ metaDescription: event.target.value })}
                placeholder="A sentence or two shown in Google results"
                className={cn(formStyles.textarea, "min-h-24", hasBengali(values.metaDescription) && "font-bengali")}
              />
              {errors.metaDescription ? (
                <span className={formStyles.error}>{errors.metaDescription}</span>
              ) : (
                <span className={formStyles.hint}>
                  {values.metaDescription.length}/{PAGE_META_DESCRIPTION_MAX}
                </span>
              )}
            </div>
          </FormCard>
        </aside>
      </div>

      {dirty && <UnsavedChangesBar message="Unsaved changes" isSaving={isSaving} onDiscard={discard} onSave={save} />}

      <ConfirmDialog
        open={deleting}
        onOpenChange={(open) => !open && setDeleting(false)}
        title={`Delete “${page?.title ?? ""}”?`}
        description="The page disappears from the website immediately. Menu links to it will stop working. This can’t be undone."
        confirmLabel="Delete page"
        variant="destructive"
        isPending={isDeleting}
        onConfirm={confirmDelete}
      />
    </>
  );
}
