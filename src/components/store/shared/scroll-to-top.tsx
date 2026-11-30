"use client";

import { useEffect, useState } from "react";
import { SCROLL_TOP_OFFSET } from "@/config/store-header";

const RING_LENGTH = 138.2;

export function ScrollToTop() {
  const [state, setState] = useState({ visible: false, progress: 0 });

  useEffect(() => {
    const update = () => {
      const y = window.scrollY;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.round(Math.min(1, y / max) * 50) / 50;
      const visible = y > SCROLL_TOP_OFFSET;
      setState((current) => (current.visible === visible && current.progress === progress ? current : { visible, progress }));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  if (!state.visible) return null;

  const toTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <button
      type="button"
      aria-label="Back to top"
      title="Back to top"
      onClick={toTop}
      className="group fixed right-6 bottom-6 z-50 flex size-[52px] animate-tt-in cursor-pointer items-center justify-center rounded-full border-0 bg-white p-0 text-choco shadow-[0_10px_24px_-8px_rgba(61,17,4,.35),0_1px_3px_rgba(61,17,4,.08)] transition-[transform,color,background-color] duration-200 hover:-translate-y-0.5 hover:bg-brand hover:text-white focus-visible:shadow-[0_0_0_4px_rgba(238,86,21,.35)] focus-visible:outline-none active:scale-[.94] motion-reduce:animate-none max-[900px]:right-4 max-[900px]:bottom-[calc(98px+env(safe-area-inset-bottom))] max-[900px]:size-[46px]"
    >
      <svg className="absolute inset-0 size-full" viewBox="0 0 52 52" aria-hidden="true">
        <circle cx="26" cy="26" r="22" fill="none" stroke="#f1e6de" strokeWidth="3" className="group-hover:stroke-transparent" />
        <circle
          cx="26"
          cy="26"
          r="22"
          fill="none"
          stroke="#ee5615"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={RING_LENGTH}
          strokeDashoffset={(RING_LENGTH * (1 - state.progress)).toFixed(1)}
          transform="rotate(-90 26 26)"
          className="transition-[stroke-dashoffset] duration-150 ease-linear group-hover:stroke-transparent"
        />
      </svg>
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="relative transition-transform duration-200 group-hover:-translate-y-0.5"
      >
        <path d="M12 19V5M6 11l6-6 6 6" />
      </svg>
    </button>
  );
}
