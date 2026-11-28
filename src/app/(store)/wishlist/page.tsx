import type { Metadata } from "next";
import { AccountShell } from "@/components/store/account/account-shell";
import { WishlistView } from "@/components/store/account/wishlist-view";

export const metadata: Metadata = {
  title: "Wishlist | Chocofest BD",
};

export default function WishlistPage() {
  return (
    <AccountShell>
      <WishlistView />
    </AccountShell>
  );
}
