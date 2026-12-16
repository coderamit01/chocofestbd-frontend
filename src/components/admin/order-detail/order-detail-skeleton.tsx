const COLUMN = "flex min-w-0 flex-col gap-6 max-[900px]:gap-4";

function CardSkeleton({ rows }: { rows: number }) {
  return (
    <div className="flex flex-col gap-4 rounded-xl bg-card px-6 py-5.5 max-[900px]:p-4.5">
      <span className="skel h-5 w-36 rounded-[6px]" />
      {Array.from({ length: rows }, (_, index) => (
        <span key={index} className="skel h-4 w-full rounded-[6px]" />
      ))}
    </div>
  );
}

export function OrderDetailSkeleton() {
  return (
    <div aria-busy="true" className={COLUMN}>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-col gap-2">
          <span className="skel h-4 w-28 rounded-[6px]" />
          <span className="skel h-8 w-80 max-w-full rounded-[6px]" />
          <span className="skel h-4 w-64 rounded-[6px]" />
        </div>
        <span className="skel h-10 w-72 rounded-[10px]" />
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)_360px] items-start gap-6 max-[1180px]:grid-cols-1 max-[900px]:gap-4">
        <div className={COLUMN}>
          <CardSkeleton rows={10} />
          <CardSkeleton rows={3} />
          <CardSkeleton rows={6} />
          <CardSkeleton rows={6} />
        </div>
        <div className={COLUMN}>
          <CardSkeleton rows={4} />
          <CardSkeleton rows={3} />
          <CardSkeleton rows={10} />
          <CardSkeleton rows={5} />
        </div>
      </div>
    </div>
  );
}
