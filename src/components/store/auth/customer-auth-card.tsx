import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/store/ui/breadcrumbs";
import { PageContainer } from "@/components/store/ui/page-container";

type CustomerAuthCardProps = {
  crumb: string;
  title: string;
  description: string;
  children: ReactNode;
};

export function CustomerAuthCard({ crumb, title, description, children }: CustomerAuthCardProps) {
  return (
    <PageContainer>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: crumb }]} />
      <div className="flex justify-center pt-8 pb-20 max-[860px]:pt-2 max-[860px]:pb-12">
        <div className="mx-auto flex w-full max-w-[460px] flex-col gap-5 rounded-[24px] bg-white p-9 shadow-[0_1px_2px_rgb(34_21_16/5%),0_0_0_1px_#f1e8e2] max-[860px]:rounded-[20px] max-[860px]:px-5 max-[860px]:py-6">
          <div>
            <h1 className="m-0 font-heading text-[28px] leading-[1.2] font-bold text-[#221510] max-[860px]:text-2xl">{title}</h1>
            <p className="mt-1.5 mb-0 font-sans text-[14.5px] leading-[1.55] text-[#5f5450]">{description}</p>
          </div>
          {children}
        </div>
      </div>
    </PageContainer>
  );
}
