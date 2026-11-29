"use client";

import { STORE_ROUTES } from "@/config/store-header";
import { authClient } from "@/lib/auth-client";
import { firstName } from "@/lib/store-cart";

/** Who is signed in on the storefront, and where the account link should go. */
export function useStoreAccount() {
  const { data } = authClient.useSession();
  const user = data?.user ?? null;

  return user
    ? { signedIn: true, href: STORE_ROUTES.account, name: user.name, label: firstName(user.name) }
    : { signedIn: false, href: STORE_ROUTES.login, name: null, label: "Sign in" };
}
