import { Icon } from "@/components/shared/icon";
import { buttonVariants } from "@/components/ui/button";
import { storeProductPath } from "@/config/products";
import { cn } from "@/lib/utils";
import type { ProductStatus } from "@/types/status";

type ViewOnStoreButtonProps = {
  name: string;
  slug: string;
  status: ProductStatus;
  /** "icon" for table rows, "label" for the product editor */
  variant?: "icon" | "label";
  trashed?: boolean;
};

/** Opens the product’s store page in a new tab. Drafts, archived and trashed products have no public page. */
export function ViewOnStoreButton({ name, slug, status, variant = "icon", trashed }: ViewOnStoreButtonProps) {
  const live = status === "ACTIVE" && !trashed;
  const hint = trashed ? "In the trash — not on the store" : live ? `View ${name} on the store` : "Publish to view it on the store";
  const className =
    variant === "icon" ? buttonVariants({ variant: "square", size: "icon-md" }) : buttonVariants({ variant: "outline" });

  if (!live) {
    return (
      <span title={hint} className={cn(className, "pointer-events-auto cursor-not-allowed opacity-45")} aria-disabled="true" aria-label={variant === "icon" ? hint : undefined}>
        <Icon name="eye" size={variant === "icon" ? 17 : 18} strokeWidth={1.8} />
        {variant === "label" && "View on store"}
      </span>
    );
  }

  return (
    <a
      href={storeProductPath(slug)}
      target="_blank"
      rel="noopener"
      title={hint}
      aria-label={variant === "icon" ? `${hint} (opens in a new tab)` : undefined}
      className={className}
    >
      <Icon name="eye" size={variant === "icon" ? 17 : 18} strokeWidth={1.8} />
      {variant === "label" && "View on store"}
    </a>
  );
}
