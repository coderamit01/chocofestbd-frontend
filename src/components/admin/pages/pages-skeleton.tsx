export function PagesSkeleton() {
  return (
    <section aria-busy="true" className="flex flex-col gap-5 rounded-xl bg-card px-6 py-5.5 max-[900px]:p-4.5">
      <div className="flex flex-wrap items-center gap-3">
        <span className="h-10.5 w-75 rounded-[10px] skel" />
        <span className="flex-1" />
        <span className="h-3.5 w-16 rounded-[6px] skel" />
        <span className="h-10 w-28 rounded-[10px] skel" />
      </div>
      <div className="flex flex-col gap-2.5">
        <span className="h-11 rounded-[10px] skel" />
        {Array.from({ length: 6 }, (_, index) => (
          <div key={index} className="flex items-center gap-4 px-4 py-3.5">
            <span className="h-4 w-1/4 rounded-[6px] skel" />
            <span className="h-3.5 w-1/5 rounded-[6px] skel" />
            <span className="h-3.5 w-14 rounded-[6px] skel" />
            <span className="h-5.5 w-10 rounded-full skel" />
            <span className="flex-1" />
            <span className="size-9 rounded-[6px] skel" />
            <span className="size-9 rounded-[6px] skel" />
          </div>
        ))}
      </div>
    </section>
  );
}
