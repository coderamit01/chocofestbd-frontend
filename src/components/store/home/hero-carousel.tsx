"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { cn } from "cn";
import { HeroCarouselArrow } from "@/components/store/home/hero-carousel-arrow";
import { HeroSlide } from "@/components/store/home/hero-slide";
import { HeroSlideDots } from "@/components/store/home/hero-slide-dots";
import type { HeroBannerItem } from "@/config/store-home";
import { useSwipeDrag } from "@/hooks/use-swipe-drag";

type HeroCarouselProps = { slides: HeroBannerItem[]; interval: number };

export function HeroCarousel({ slides, interval }: HeroCarouselProps) {
  const [active, setActive] = useState(0);
  const count = slides.length;
  const step = (delta: number) => setActive((index) => (index + delta + count) % count);
  const { offset, dragging, handlers } = useSwipeDrag({ onSwipe: step });

  useEffect(() => {
    if (dragging || count < 2) return;
    const timer = setTimeout(() => setActive((index) => (index + 1) % count), interval);
    return () => clearTimeout(timer);
  }, [active, dragging, count, interval]);

  return (
    <div className="group/hero relative h-[440px] overflow-hidden rounded-[12px] bg-[#efe7e1] max-[1180px]:aspect-[16/8.4] max-[1180px]:h-auto max-[900px]:aspect-video max-[900px]:rounded-[10px]">
      <div
        {...(count > 1 ? handlers : {})}
        style={{ "--hero-i": active, "--hero-drag": `${offset}px` } as CSSProperties}
        className={cn(
          "absolute inset-0 flex translate-x-[calc(var(--hero-i)*-100%_+_var(--hero-drag))] touch-pan-y select-none",
          count > 1 && "cursor-grab",
          dragging
            ? "cursor-grabbing transition-none"
            : "transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none",
        )}
      >
        {slides.map((slide, index) => (
          <HeroSlide key={slide.id} slide={slide} active={index === active} preload={index === 0} />
        ))}
      </div>
      <HeroCarouselArrow direction="prev" onClick={() => step(-1)} />
      <HeroCarouselArrow direction="next" onClick={() => step(1)} />
      <HeroSlideDots count={count} active={active} onSelect={setActive} />
    </div>
  );
}
