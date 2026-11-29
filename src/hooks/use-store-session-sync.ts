"use client";

import { useEffect } from "react";
import { cartActions } from "@/hooks/use-store-cart";
import { wishlistActions } from "@/hooks/use-store-wishlist";
import { authClient } from "@/lib/auth-client";

export function useStoreSessionSync() {
  const { data, isPending } = authClient.useSession();
  const userId = data?.user.id ?? null;

  useEffect(() => {
    if (isPending) return;
    void cartActions.sync(userId);
    void wishlistActions.sync(userId);
  }, [userId, isPending]);
}
