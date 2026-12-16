import { cn } from "@/lib/utils";

export function RadioDot({ checked }: { checked: boolean }) {
  return (
    <span className={cn("size-4.5 flex-none rounded-full bg-white transition-[border] duration-150", checked ? "border-[5.5px] border-brand" : "border-[1.5px] border-[#cbbfb7]")} />
  );
}
