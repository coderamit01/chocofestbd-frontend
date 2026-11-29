export function MenusSkeleton() {
  return (
    <div aria-busy="true" className="flex items-start gap-5 max-[1180px]:flex-col">
      <div className="flex w-[300px] flex-none flex-col gap-4 max-[1180px]:w-full">
        <section className="flex flex-col gap-1 rounded-xl bg-card p-3">
          <span className="mx-2.5 my-2.5 h-3 w-28 rounded-[6px] skel" />
          {Array.from({ length: 4 }, (_, index) => (
            <div key={index} className="flex items-center gap-3 p-2.5">
              <span className="size-14 rounded-[36%] skel" />
              <span className="flex flex-1 flex-col gap-2">
                <span className="h-3.5 w-24 rounded-[6px] skel" />
                <span className="h-3 w-36 rounded-[6px] skel" />
              </span>
            </div>
          ))}
        </section>
        <section className="h-96 rounded-xl bg-card" />
      </div>
      <section className="flex min-w-0 flex-1 flex-col gap-5 rounded-xl bg-card px-6 py-5.5 max-[1180px]:w-full">
        <div className="flex items-center gap-3">
          <span className="size-14 rounded-[36%] skel" />
          <span className="flex flex-1 flex-col gap-2">
            <span className="h-5 w-40 rounded-[6px] skel" />
            <span className="h-3 w-72 rounded-[6px] skel" />
          </span>
          <span className="h-10 w-24 rounded-[10px] skel" />
          <span className="h-10 w-32 rounded-[10px] skel" />
        </div>
        <div className="flex flex-col gap-2">
          {Array.from({ length: 7 }, (_, index) => (
            <div key={index} className="flex items-center gap-2.5 rounded-[14px] p-2 shadow-[inset_0_0_0_1px_var(--line)]">
              <span className="h-11 w-10 rounded-[6px] skel" />
              <span className="flex flex-1 flex-col gap-2">
                <span className="h-4 w-1/3 rounded-[6px] skel" />
                <span className="h-3 w-1/2 rounded-[6px] skel" />
              </span>
              <span className="h-5.5 w-10 rounded-full skel" />
              <span className="size-9 rounded-[9px] skel" />
              <span className="size-9 rounded-[9px] skel" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
