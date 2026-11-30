import Image from "next/image";
import Link from "next/link";
import type { HeroBannerItem } from "@/config/store-home";

type HeroSlideProps = { slide: HeroBannerItem; active: boolean; preload?: boolean };

export function HeroSlide({ slide, active, preload }: HeroSlideProps) {
  return (
    <Link
      href={slide.href}
      aria-hidden={!active}
      tabIndex={active ? 0 : -1}
      draggable={false}
      className="relative block h-full w-full flex-none"
    >
      <Image
        src={slide.image}
        alt={slide.alt}
        fill
        preload={preload}
        draggable={false}
        sizes="(max-width: 1180px) 100vw, 780px"
        className="block object-cover"
      />
    </Link>
  );
}
