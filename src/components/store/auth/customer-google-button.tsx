"use client";

import { useState } from "react";
import { GOOGLE_UNAVAILABLE } from "@/config/customer-auth";
import { authClient } from "@/lib/auth-client";
import { portalRedirect } from "@/lib/route-guard";

type CustomerGoogleButtonProps = {
  onError: (message: string) => void;
};

function GoogleMark() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.2-2.1 3.5-5.1 3.5-8.7z" />
      <path fill="#34A853" d="M12 24c3.2 0 6-1.1 7.9-2.9l-3.9-3c-1.1.7-2.4 1.2-4 1.2-3.1 0-5.7-2.1-6.7-4.9h-4v3.1A12 12 0 0 0 12 24z" />
      <path fill="#FBBC05" d="M5.3 14.3a7.2 7.2 0 0 1 0-4.6V6.6h-4a12 12 0 0 0 0 10.8l4-3.1z" />
      <path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.3 6.6l4 3.1C6.3 6.9 8.9 4.8 12 4.8z" />
    </svg>
  );
}

export function CustomerGoogleButton({ onError }: CustomerGoogleButtonProps) {
  const [pending, setPending] = useState(false);

  const signInWithGoogle = async () => {
    setPending(true);
    const { origin, pathname, search } = window.location;
    const callbackUrl = new URLSearchParams(search).get("callbackUrl");
    const { error } = await authClient.signIn.social({
      provider: "google",
      callbackURL: new URL(portalRedirect("customer", callbackUrl, "CUSTOMER"), origin).toString(),
      errorCallbackURL: new URL(`${pathname}${search}`, origin).toString(),
    });
    if (error) {
      setPending(false);
      onError(error.status === 404 ? GOOGLE_UNAVAILABLE : (error.message ?? GOOGLE_UNAVAILABLE));
    }
  };

  return (
    <>
      <div className="flex items-center gap-3 font-sans text-[12.5px] text-[#8a7f79] before:h-px before:flex-1 before:bg-[#eee6e0] before:content-[''] after:h-px after:flex-1 after:bg-[#eee6e0] after:content-['']">
        or
      </div>
      <button
        type="button"
        onClick={signInWithGoogle}
        disabled={pending}
        aria-busy={pending || undefined}
        className="flex h-[50px] w-full cursor-pointer disabled:cursor-wait disabled:opacity-70 items-center justify-center gap-2.5 rounded-[14px] border border-[#e6dcd4] bg-white font-sans text-[14.5px] leading-none font-medium text-[#221510] hover:border-[#cdbfb6]"
      >
        <GoogleMark />
        Continue with Google
      </button>
    </>
  );
}
