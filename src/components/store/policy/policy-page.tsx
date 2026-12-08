import { cn } from "cn";
import Image from "next/image";
import { Breadcrumbs } from "@/components/store/ui/breadcrumbs";
import { PageContainer } from "@/components/store/ui/page-container";
import { StoreCard } from "@/components/store/ui/store-card";
import { POLICY_EMPTY_TEXT } from "@/config/store-policies";
import { toStorePolicy } from "@/lib/store-policy";
import type { PublicPage } from "@/types/page";
import { PolicySection } from "./policy-section";
import { POLICY_BODY_CLASS, POLICY_PARAGRAPH_CLASS } from "./policy-styles";
import { PolicyToc } from "./policy-toc";

export function PolicyPage({ page }: { page: PublicPage }) {
  const policy = toStorePolicy(page);
  const hasToc = policy.sections.length > 0;
  const empty = !policy.intro && !hasToc;

  return (
    <PageContainer page>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: policy.title }]} />
      <div
        className={cn(
          "grid items-start gap-7 pt-2.5",
          hasToc ? "grid-cols-[240px_1fr] max-[900px]:grid-cols-1" : "grid-cols-1",
        )}
      >
        {hasToc && <PolicyToc sections={policy.sections} updated={policy.updated} />}
        <StoreCard as="article" className="px-10 py-9 text-base leading-[normal] max-[900px]:px-[18px] max-[900px]:py-[22px]">
          {page.thumbnail && (
            <div className="relative mb-6 aspect-[21/9] overflow-hidden rounded-2xl bg-surface-2 max-[900px]:aspect-video">
              <Image src={page.thumbnail} alt="" fill priority sizes="(max-width: 1400px) 100vw, 1400px" className="object-cover" />
            </div>
          )}
          <h1 className="mb-2 font-heading text-[34px] leading-[1.15] font-bold tracking-normal text-ink max-[900px]:text-[26px]">
            {policy.title}
          </h1>
          {policy.intro && <div className={cn("mt-4", POLICY_BODY_CLASS)} dangerouslySetInnerHTML={{ __html: policy.intro }} />}
          {policy.sections.map((section, index) => (
            <PolicySection key={section.id} section={section} index={index + 1} />
          ))}
          {empty && <p className={cn("mt-4", POLICY_PARAGRAPH_CLASS)}>{POLICY_EMPTY_TEXT}</p>}
        </StoreCard>
      </div>
    </PageContainer>
  );
}
