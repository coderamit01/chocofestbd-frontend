import Image from "next/image";
import { cn } from "cn";

type ProductThumbProps = {
  src: string;
  alt: string;
  className?: string;
};

export function ProductThumb({ src, alt, className }: ProductThumbProps) {
  return (
    <span className={cn("relative flex size-12 flex-none overflow-hidden rounded-[12px] bg-[#faf8f6]", className)}>
      <Image src={src} alt={alt} fill sizes="64px" className="object-contain p-1" />
    </span>
  );
}
