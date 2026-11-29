"use client";

import { cn } from "cn";
import { Icon, type IconName } from "@/components/shared/icon";
import { copyWithToast } from "@/lib/clipboard";

type ShareTarget = {
  label: string;
  icon: IconName;
  solid?: boolean;
  hover: string;
  href: (url: string, title: string) => string;
};

const SHARE_TARGETS: ShareTarget[] = [
  {
    label: "Share on Facebook",
    icon: "facebookSolid",
    solid: true,
    hover: "hover:border-[#1877f2] hover:bg-[#1877f2] hover:text-white",
    href: (url) => `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
  },
  {
    label: "Share on Messenger",
    icon: "messenger",
    hover: "hover:border-[#0084ff] hover:bg-[#0084ff] hover:text-white",
    href: (url) => `fb-messenger://share/?link=${encodeURIComponent(url)}`,
  },
  {
    label: "Share on WhatsApp",
    icon: "whatsapp",
    hover: "hover:border-[#1fa855] hover:bg-[#1fa855] hover:text-white",
    href: (url, title) => `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`,
  },
];

const SHARE_BUTTON =
  "inline-flex size-9 cursor-pointer items-center justify-center rounded-full border border-[#ece4de] bg-white p-0 text-ink-2 transition-[background-color,color,border-color] duration-150 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand/35";

export function ShareButtons({ url, title }: { url: string; title: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="mr-0.5 font-sans text-[13.5px] leading-none font-medium text-[#8a7f79]">Share</span>
      {SHARE_TARGETS.map((target) => (
        <a
          key={target.icon}
          href={target.href(url, title)}
          target="_blank"
          rel="noopener"
          aria-label={target.label}
          className={cn(SHARE_BUTTON, target.hover)}
        >
          <Icon
            name={target.icon}
            size={16}
            strokeWidth={1.8}
            fill={target.solid ? "currentColor" : "none"}
            stroke={target.solid ? "none" : "currentColor"}
          />
        </a>
      ))}
      <button
        type="button"
        aria-label="Copy product link"
        onClick={() => copyWithToast(url, "Link copied")}
        className={cn(SHARE_BUTTON, "hover:border-[#ffd0b5] hover:bg-brand-50 hover:text-brand")}
      >
        <Icon name="link" size={16} strokeWidth={1.8} />
      </button>
    </div>
  );
}
