import { Icon } from "@/components/shared/icon";
import { formatPhone, getInitials } from "@/lib/utils";
import type { Profile } from "@/types/profile";
import { InitialsAvatar } from "./initials-avatar";

export function AccountProfileCard({ profile }: { profile: Profile }) {
  return (
    <div className="flex items-center gap-3 rounded-[20px] bg-[linear-gradient(135deg,#3d1104,#6b2410)] p-[18px] text-white max-[900px]:p-3.5">
      <InitialsAvatar initials={getInitials(profile.name)} image={profile.image} className="size-14 bg-brand text-lg" />
      <span className="flex min-w-0 flex-col gap-0.5">
        <b className="truncate">{profile.name}</b>
        <small className="truncate text-[12.5px] text-[#e6cfc3]">
          {profile.phone ? formatPhone(profile.phone) : profile.email}
        </small>
        <span className="mt-1 inline-flex items-center gap-1 self-start rounded-full bg-white/14 px-2 py-1 text-[11px] text-[#ffd8a8]">
          <Icon name="star" size={12} strokeWidth={1.8} />
          {profile.points.toLocaleString("en-IN")} pts
        </span>
      </span>
    </div>
  );
}
