export function ShopByCategorySkeleton() {
  return (
    <section aria-busy="true" className="flex flex-col gap-5 rounded-xl bg-card px-6 py-5.5">
      <div className="flex items-center gap-3">
        <span className="size-14 rounded-[36%] skel" />
        <span className="flex flex-1 flex-col gap-2">
          <span className="h-5 w-44 rounded-[6px] skel" />
          <span className="h-3 w-80 rounded-[6px] skel" />
        </span>
        <span className="h-10 w-24 rounded-[10px] skel" />
        <span className="h-10 w-24 rounded-[10px] skel" />
      </div>
      <div className="grid grid-cols-[300px_minmax(0,1fr)] gap-6 max-[1180px]:grid-cols-1">
        <span className="h-96 rounded-[12px] skel" />
        <div className="flex flex-col gap-2">
          {Array.from({ length: 6 }, (_, index) => (
            <div key={index} className="flex items-center gap-3 rounded-[14px] p-2 shadow-[inset_0_0_0_1px_var(--line)]">
              <span className="h-11 w-7 rounded-[6px] skel" />
              <span className="size-11 rounded-[10px] skel" />
              <span className="flex flex-1 flex-col gap-2">
                <span className="h-4 w-1/3 rounded-[6px] skel" />
                <span className="h-3 w-1/2 rounded-[6px] skel" />
              </span>
              <span className="size-9 rounded-[9px] skel" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
