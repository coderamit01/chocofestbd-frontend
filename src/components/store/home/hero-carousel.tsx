"use client";

import { useEffect, useState } from "react";
import { cn } from "cn";
import { HeroCarouselArrow } from "@/components/store/home/hero-carousel-arrow";
import { HeroSlide } from "@/components/store/home/hero-slide";
import { HeroSlideDots } from "@/components/store/home/hero-slide-dots";
import type { HeroBannerItem } from "@/config/store-home";
import { useSwipeDrag } from "@/hooks/use-swipe-drag";

type HeroCarouselProps = { slides: HeroBannerItem[]; interval: number };

const SLIDE_TRANSITION = "transform 900ms cubic-bezier(.65,0,.35,1)";

export function HeroCarousel({ slides, interval }: HeroCarouselProps) {
  const count = slides.length;
  const loops = count > 1;
  // With a copy of the last slide before the first and of the first after the last,
  // the track always slides one step, then jumps back to the real slide unseen.
  const track = loops ? [slides[count - 1], ...slides, slides[0]] : slides;
  const [position, setPosition] = useState(loops ? 1 : 0);
  const [animate, setAnimate] = useState(true);
  const [othersReady, setOthersReady] = useState(false);
  const active = loops ? (position - 1 + count) % count : 0;

  const goTo = (next: number) => {
    setOthersReady(true);
    setAnimate(true);
    setPosition(Math.max(0, Math.min(count + 1, next)));
  };
  const step = (delta: number) => goTo(position + delta);
  const { offset, dragging, handlers } = useSwipeDrag({ onSwipe: step });

  const settle = () => {
    if (position === 0 || position === count + 1) {
      setAnimate(false);
      setPosition(position === 0 ? count : 1);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => setOthersReady(true), interval / 2);
    return () => clearTimeout(timer);
  }, [interval]);

  useEffect(() => {
    if (dragging || !loops || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => goTo(position + 1), interval);
    return () => clearTimeout(timer);
  });

  return (
    <div className="group/hero relative h-[440px] overflow-hidden rounded-[12px] bg-[#efe7e1] max-[1180px]:aspect-[16/8.4] max-[1180px]:h-auto max-[900px]:aspect-video max-[900px]:rounded-[10px]">
      <div
        {...(loops ? handlers : {})}
        onTransitionEnd={(event) => event.target === event.currentTarget && settle()}
        style={{
          transform: `translate3d(calc(${position * -100}% + ${offset}px), 0, 0)`,
          transition: dragging || !animate ? "none" : SLIDE_TRANSITION,
        }}
        className={cn(
          "absolute inset-0 flex touch-pan-y select-none will-change-transform",
          loops && "cursor-grab",
          dragging && "cursor-grabbing",
        )}
      >
        {track.map((slide, index) => {
          const real = loops ? index - 1 : index;
          const isClone = real < 0 || real >= count;
          return (
            <HeroSlide
              key={isClone ? `clone-${index}` : slide.id}
              slide={slide}
              active={!isClone && real === active}
              shown={index === position}
              animate={animate}
              first={real === 0 && !isClone}
              load={othersReady || (real === 0 && !isClone)}
            />
          );
        })}
      </div>
      {loops && (
        <>
          <HeroCarouselArrow direction="prev" onClick={() => step(-1)} />
          <HeroCarouselArrow direction="next" onClick={() => step(1)} />
        </>
      )}
      <HeroSlideDots count={count} active={active} onSelect={(index) => goTo(index + 1)} />
    </div>
  );
}
