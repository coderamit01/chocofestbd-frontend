import Image from "next/image";
import { cn } from "cn";

type InitialsAvatarProps = {
  initials: string;
  image?: string | null;
  className?: string;
};

export function InitialsAvatar({ initials, image, className }: InitialsAvatarProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative flex size-9 flex-none items-center justify-center overflow-hidden rounded-full font-heading text-[13px] leading-none font-semibold text-white",
        className,
      )}
    >
      {image ? <Image src={image} alt="" fill sizes="56px" className="object-cover" /> : initials}
    </span>
  );
}
