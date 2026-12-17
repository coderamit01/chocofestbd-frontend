import { AccountShell } from "@/components/store/account/account-shell";
import { WishlistView } from "@/components/store/account/wishlist-view";
import { privateMetadata } from "@/lib/seo";

export const metadata = privateMetadata("Wishlist");

export default function WishlistPage() {
  return (
    <AccountShell>
      <WishlistView />
    </AccountShell>
  );
}
