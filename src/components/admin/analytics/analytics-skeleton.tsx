export function AnalyticsSkeleton() {
  return (
    <div className="flex flex-col gap-5" aria-busy="true">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4 max-[560px]:grid-cols-2 max-[560px]:gap-3">
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className="flex flex-col gap-3 rounded-xl bg-card px-5 py-4.5">
            <span className="skel h-3.5 w-24 rounded-[6px]" />
            <span className="skel h-7 w-28 rounded-[6px]" />
            <span className="skel h-3 w-36 rounded-[6px]" />
          </div>
        ))}
      </div>
      <div className="grid grid-cols-[minmax(0,2fr)_minmax(0,1fr)] gap-5 max-[1180px]:grid-cols-1">
        <div className="flex flex-col gap-4 rounded-xl bg-card p-5.5">
          <span className="skel h-4 w-40 rounded-[6px]" />
          <span className="skel h-[220px] rounded-[12px]" />
        </div>
        <div className="flex flex-col gap-4 rounded-xl bg-card p-6">
          <span className="skel h-4 w-24 rounded-[6px]" />
          <span className="skel h-11 w-20 rounded-[6px]" />
          <span className="skel h-16 rounded-[8px]" />
        </div>
      </div>
    </div>
  );
}
