"use client";

/* eslint-disable @next/next/no-img-element */
import { useState } from "react";

const FALLBACK_LOGO = "/brand/logo.png";

export function InvoiceLogo({ src, alt }: { src: string | null; alt: string }) {
  const [failed, setFailed] = useState(false);

  return (
    <img
      src={!src || failed ? FALLBACK_LOGO : src}
      alt={alt}
      onError={() => setFailed(true)}
      className="block h-auto w-[90px]"
    />
  );
}
