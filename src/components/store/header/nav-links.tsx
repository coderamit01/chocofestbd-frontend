import Link from "next/link";
import { cn } from "cn";
import { Icon } from "@/components/shared/icon";
import type { StoreNavLink } from "@/types/store";
import { HotTag } from "./hot-tag";
import { isActivePath } from "./is-active-path";

type NavLinksProps = {
  links: StoreNavLink[];
  pathname: string | null;
};

const newTabProps = (link: StoreNavLink) => (link.newTab ? { target: "_blank", rel: "noopener noreferrer" } : {});

export function NavLinks({ links, pathname }: NavLinksProps) {
  return (
    // Clip sideways only, so dropdowns can open below the bar
    <div className="flex min-w-0 flex-1 items-center gap-1 overflow-x-clip">
      {links.map((link) => {
        const children = link.children ?? [];
        const active = isActivePath(pathname, link.href) || children.some((child) => isActivePath(pathname, child.href));

        return (
          <div key={`${link.href}-${link.label}`} className="group/nav relative">
            <Link
              href={link.href}
              {...newTabProps(link)}
              aria-current={isActivePath(pathname, link.href) ? "page" : undefined}
              aria-haspopup={children.length ? "true" : undefined}
              className={cn(
                "relative inline-flex h-10 items-center gap-1.5 rounded-lg px-3 font-sans text-sm leading-none font-medium whitespace-nowrap hover:bg-brand-50 hover:text-brand",
                active
                  ? "text-brand after:absolute after:right-3 after:-bottom-2 after:left-3 after:h-[3px] after:rounded-t-[3px] after:bg-brand"
                  : "text-store-text",
              )}
            >
              {link.label}
              {link.tag && <HotTag label={link.tag} />}
              {children.length > 0 && (
                <Icon name="chevronDown" size={14} strokeWidth={1.8} className="transition-transform group-hover/nav:rotate-180" />
              )}
            </Link>
            {children.length > 0 && (
              <div className="invisible absolute top-full left-0 z-50 pt-2 opacity-0 transition-[opacity,visibility] group-focus-within/nav:visible group-focus-within/nav:opacity-100 group-hover/nav:visible group-hover/nav:opacity-100">
                <ul className="flex min-w-52 flex-col gap-0.5 rounded-[14px] border border-store-line bg-white p-1.5 shadow-store-nav">
                  {children.map((child) => (
                    <li key={`${child.href}-${child.label}`}>
                      <Link
                        href={child.href}
                        {...newTabProps(child)}
                        aria-current={isActivePath(pathname, child.href) ? "page" : undefined}
                        className={cn(
                          "flex items-center gap-2 rounded-[10px] px-3 py-2.5 font-sans text-[13.5px] leading-none font-medium whitespace-nowrap hover:bg-brand-50 hover:text-brand",
                          isActivePath(pathname, child.href) ? "text-brand" : "text-store-text",
                        )}
                      >
                        {child.label}
                        {child.tag && <HotTag label={child.tag} />}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
