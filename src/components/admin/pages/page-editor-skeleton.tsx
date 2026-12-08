export function PageEditorSkeleton() {
  return (
    <div aria-busy="true" className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-col gap-2.5">
          <span className="h-3.5 w-24 rounded-[6px] skel" />
          <span className="h-7 w-56 rounded-[8px] skel" />
          <span className="h-3.5 w-36 rounded-[6px] skel" />
        </div>
        <span className="h-10 w-28 rounded-[10px] skel" />
      </div>
      <div className="flex flex-wrap items-start gap-6">
        <div className="flex min-w-0 flex-[2_1_600px] flex-col gap-5 rounded-xl bg-card px-6 py-5.5">
          <span className="h-5 w-24 rounded-[6px] skel" />
          <span className="h-10.5 rounded-[10px] skel" />
          <span className="h-10.5 rounded-[10px] skel" />
          <span className="h-105 rounded-[12px] skel" />
        </div>
        <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-6">
          <span className="h-32 rounded-xl skel" />
          <span className="h-44 rounded-xl skel" />
        </div>
      </div>
    </div>
  );
}
