import type { Metadata } from "next";
import { HtmlDocument } from "@/components/shared/html-document";
import { SEO_HOME } from "@/config/seo";
import { STORE_SITE_URL } from "@/config/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(STORE_SITE_URL),
  title: SEO_HOME.title,
  description: SEO_HOME.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <HtmlDocument>{children}</HtmlDocument>;
}
