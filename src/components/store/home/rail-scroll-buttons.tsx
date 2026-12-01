"use client";

import { RailButton } from "@/components/store/home/rail-button";
import { scrollRail } from "@/lib/rail-scroll";

type RailScrollButtonsProps = {
  targetId: string;
  prevLabel: string;
  nextLabel: string;
};

export function RailScrollButtons({ targetId, prevLabel, nextLabel }: RailScrollButtonsProps) {
  return (
    <div className="flex items-center gap-2">
      <RailButton direction="prev" label={prevLabel} onClick={() => scrollRail(targetId, -1)} />
      <RailButton direction="next" label={nextLabel} onClick={() => scrollRail(targetId, 1)} />
    </div>
  );
}
