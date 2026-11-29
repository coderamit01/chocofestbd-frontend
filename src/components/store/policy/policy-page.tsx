import { cn } from "cn";
import { HelpBanner } from "@/components/store/faq/help-banner";
import { Breadcrumbs } from "@/components/store/ui/breadcrumbs";
import { HeroKicker } from "@/components/store/ui/hero-kicker";
import { PageContainer } from "@/components/store/ui/page-container";
import { StoreCard } from "@/components/store/ui/store-card";
import { POLICY_EMPTY_TEXT } from "@/config/store-policies";
import { toStorePolicy } from "@/lib/store-policy";
import { getLegalPages, getStoreSettings } from "@/services/store-setting.service";
import type { PolicyCopy } from "@/types/store-policy";
import { PolicySection } from "./policy-section";
import { POLICY_BODY_CLASS, POLICY_PARAGRAPH_CLASS } from "./policy-styles";
import { PolicyToc } from "./policy-toc";

export async function PolicyPage({ copy }: { copy: PolicyCopy }) {
  const [legal, { general }] = await Promise.all([getLegalPages(), getStoreSettings()]);
  const policy = toStorePolicy(copy, legal, general.businessHours);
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
        <StoreCard
          as="article"
          className="max-w-[760px] px-10 py-9 text-base leading-[normal] max-[900px]:px-[18px] max-[900px]:py-[22px]"
        >
          <HeroKicker>{policy.kicker}</HeroKicker>
          <h1 className="mt-3 mb-2 font-heading text-[34px] leading-[1.15] font-bold tracking-normal text-ink max-[900px]:text-[26px]">
            {policy.title}
          </h1>
          <p className={POLICY_PARAGRAPH_CLASS}>{policy.lead}</p>
          {policy.intro && <div className={cn("mt-4", POLICY_BODY_CLASS)} dangerouslySetInnerHTML={{ __html: policy.intro }} />}
          {policy.sections.map((section, index) => (
            <PolicySection key={section.id} section={section} index={index + 1} />
          ))}
          {empty && <p className={cn("mt-4", POLICY_PARAGRAPH_CLASS)}>{POLICY_EMPTY_TEXT}</p>}
          <HelpBanner className="mt-5" title={policy.helpTitle} text={policy.helpText} />
        </StoreCard>
      </div>
    </PageContainer>
  );
}
