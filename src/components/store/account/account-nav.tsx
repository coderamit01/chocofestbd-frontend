"use client";

import { usePathname } from "next/navigation";
import { LOGIN_PATH } from "@/config/routes";
import { useLogout } from "@/hooks/use-logout";
import { useStoreWishlist } from "@/hooks/use-store-wishlist";
import type { AccountBadge, AccountTab } from "@/types/store-account";
import { AccountNavItem } from "./account-nav-item";

type AccountNavProps = {
  tabs: AccountTab[];
  orderCount?: number;
  signedIn?: boolean;
};

export function AccountNav({ tabs, orderCount, signedIn }: AccountNavProps) {
  const pathname = usePathname();
  const wishlist = useStoreWishlist();
  const { logout, isPending } = useLogout();
  const counts: Record<AccountBadge, number | undefined> = { orders: orderCount, wishlist: wishlist.count };

  return (
    <nav
      aria-label="My account"
      className="flex flex-col rounded-[20px] border border-[#f0ebe6] bg-white p-2 max-[900px]:flex-row max-[900px]:overflow-x-auto max-[900px]:p-1.5"
    >
      {tabs.map((tab) => (
        <AccountNavItem
          key={tab.href}
          href={tab.href}
          label={tab.label}
          icon={tab.icon}
          count={tab.badge && counts[tab.badge]}
          active={pathname === tab.href}
        />
      ))}
      {signedIn === true && <AccountNavItem label="Sign out" icon="logout" onClick={logout} disabled={isPending} />}
      {signedIn === false && (
        <AccountNavItem
          href={`${LOGIN_PATH}?callbackUrl=${encodeURIComponent(pathname)}`}
          label="Sign in"
          icon="user"
        />
      )}
    </nav>
  );
}
