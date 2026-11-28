import { cn } from "cn";

type ScrimProps = {
  onClick: () => void;
  className?: string;
};

export function Scrim({ onClick, className }: ScrimProps) {
  return (
    <div
      aria-hidden="true"
      onClick={onClick}
      className={cn("fixed inset-0 z-50 animate-fade bg-ink/35", className)}
    />
  );
}
