import Image from "next/image";
import Link from "next/link";
import { cn } from "cn";
import type { HeroBannerItem } from "@/config/store-home";

type HeroSlideProps = {
  slide: HeroBannerItem;
  /** The real slide in view: focusable and announced */
  active: boolean;
  /** In view, including the loop copies: fully bright */
  shown: boolean;
  /** Off while the loop jumps from a copy back to the real slide, so nothing visibly changes */
  animate: boolean;
  preload?: boolean;
};

export function HeroSlide({ slide, active, shown, animate, preload }: HeroSlideProps) {
  return (
    <Link
      href={slide.href}
      aria-hidden={!active}
      tabIndex={active ? 0 : -1}
      draggable={false}
      className="relative block h-full w-full flex-none overflow-hidden"
    >
      <Image
        src={slide.image}
        alt={slide.alt}
        fill
        preload={preload}
        draggable={false}
        sizes="(max-width: 1180px) 100vw, 780px"
        className={cn(
          "block object-cover",
          animate && "transition-opacity duration-1400 ease-[cubic-bezier(.22,.8,.24,1)]",
          shown ? "opacity-100" : "opacity-70",
        )}
      />
    </Link>
  );
}
