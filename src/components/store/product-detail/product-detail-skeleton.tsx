import { PageContainer } from "@/components/store/ui/page-container";

export function ProductDetailSkeleton() {
  return (
    <PageContainer page aria-busy="true" aria-label="Loading product">
      <div className="pt-[18px] pb-1.5 max-[900px]:hidden">
        <span className="skel block h-4 w-56 rounded-md" />
      </div>
      <div className="grid grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] items-start gap-7 pt-2 max-[900px]:grid-cols-1 max-[900px]:gap-3.5">
        <span className="skel block aspect-square rounded-[24px]" />
        <div className="flex flex-col gap-4 rounded-[24px] border border-[#f0ebe6] bg-white px-[30px] py-7">
          <span className="skel block h-4 w-32 rounded-md" />
          <span className="skel block h-10 w-4/5 rounded-lg" />
          <span className="skel block h-9 w-40 rounded-lg" />
          <span className="skel block h-[54px] rounded-[14px]" />
          <span className="skel block h-[54px] rounded-[14px]" />
          <span className="skel block h-24 rounded-[14px]" />
        </div>
      </div>
    </PageContainer>
  );
}
