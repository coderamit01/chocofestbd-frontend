import { HtmlDocument } from "@/components/shared/html-document";
import { StoreNotFound } from "@/components/store/not-found/store-not-found";
import { StoreShell } from "@/components/store/shared/store-shell";
import { SEO_SITE_NAME } from "@/config/seo";
import "./globals.css";

export const metadata = { title: `Page not found | ${SEO_SITE_NAME}` };

export default function GlobalNotFound() {
  return (
    <HtmlDocument>
      <StoreShell>
        <StoreNotFound />
      </StoreShell>
    </HtmlDocument>
  );
}
