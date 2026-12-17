import type { ReactNode } from "react";
import { FONT_VARIABLES } from "@/lib/fonts";

export function HtmlDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${FONT_VARIABLES} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
