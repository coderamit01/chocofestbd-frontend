"use client";

import { HeaderActionLink } from "./header-action";
import { useStoreAccount } from "./use-store-account";

/** "Sign in" for guests; the customer's first name, linking to their account, once signed in. */
export function AccountAction() {
  const account = useStoreAccount();

  return (
    <HeaderActionLink
      href={account.href}
      icon="user"
      label={account.label}
      aria-label={account.signedIn ? "My account" : "Sign in"}
    />
  );
}
