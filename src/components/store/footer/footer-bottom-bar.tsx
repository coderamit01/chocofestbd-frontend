import Link from "next/link";
import { Container } from "@/components/store/shared/container";
import type { FooterLink } from "@/types/store-footer";
import { CopyrightYear } from "./copyright-year";

type FooterBottomBarProps = { brandName: string; links: FooterLink[]; developer: { name: string; href: string } };

export function FooterBottomBar({ brandName, links, developer }: FooterBottomBarProps) {
  return (
    <div className="border-t border-store-line-soft bg-store-field">
      <Container className="flex min-h-[58px] flex-wrap items-center gap-5 text-[12.5px] text-store-muted max-[900px]:flex-col max-[900px]:justify-center max-[900px]:gap-2 max-[900px]:pt-4 max-[900px]:pb-[88px] max-[900px]:text-center">
        <span>
          © <CopyrightYear /> {brandName}
        </span>
        <span className="flex gap-4">
          {links.map((link) => (
            <Link key={link.href} href={link.href} prefetch={false} className="text-store-muted no-underline hover:text-brand">
              {link.label}
            </Link>
          ))}
        </span>
        <span className="min-w-0 flex-1 max-[900px]:hidden" />
        <span>
          Developed by{" "}
          <a
            href={developer.href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-brand no-underline hover:underline"
          >
            {developer.name}
          </a>
        </span>
      </Container>
    </div>
  );
}
