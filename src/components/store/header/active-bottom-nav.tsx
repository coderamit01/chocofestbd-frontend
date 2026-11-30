"use client";

import { usePathname } from "next/navigation";
import { BottomNav } from "./bottom-nav";

export function ActiveBottomNav() {
  return <BottomNav pathname={usePathname()} />;
}
