import { cn } from "cn";
import { Icon } from "@/components/shared/icon";

type CategoryArrowProps = { direction: "left" | "right"; onClick: () => void };

export function CategoryArrow({ direction, onClick }: CategoryArrowProps) {
  const isLeft = direction === "left";

  return (
    <button
      type="button"
      aria-label={isLeft ? "Previous categories" : "Next categories"}
      onClick={onClick}
      className={cn(
        "absolute top-[calc(50%-34px)] z-2 flex size-9 cursor-pointer items-center justify-center rounded-full border-0 bg-white text-ink shadow-[0_4px_12px_rgba(34,21,16,.14)] transition-colors hover:bg-brand hover:text-white focus-visible:shadow-focus focus-visible:outline-none max-[900px]:top-[calc(50%-27px)] max-[900px]:size-7.5",
        isLeft ? "-left-4.5 max-[900px]:-left-1.5" : "-right-4.5 max-[900px]:-right-1.5",
      )}
    >
      <Icon name={isLeft ? "chevronLeft" : "chevronRight"} size={17} strokeWidth={2} className="max-[900px]:size-[15px]" />
    </button>
  );
}
