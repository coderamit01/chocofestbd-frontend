"use client";

import { useTransition } from "react";
import { usePathname, useRouter } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { loginPathFor } from "@/lib/route-guard";

export function useLogout() {
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const logout = () =>
    startTransition(async () => {
      const { error } = await authClient.signOut();
      if (error) {
        toast.error("Couldn’t log out", { description: error.message ?? "Please try again." });
        return;
      }
      router.replace(loginPathFor(pathname));
      router.refresh();
    });

  return { logout, isPending };
}
