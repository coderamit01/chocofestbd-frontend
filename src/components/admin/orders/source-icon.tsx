import type { OrderSource } from "@/config/new-order";

type SourceIconProps = {
  source: OrderSource;
  color?: string;
  size?: number;
};

export function SourceIcon({ source: { path, strokeWidth, color: brandColor }, color = brandColor, size = 17 }: SourceIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={strokeWidth}
      fill={strokeWidth ? "none" : color}
      stroke={strokeWidth ? color : "none"}
      className="flex-none"
    >
      <path d={path} />
    </svg>
  );
}
