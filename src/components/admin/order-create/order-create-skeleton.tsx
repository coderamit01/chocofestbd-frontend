import { Skeleton } from "@/components/ui/skeleton";
import { orderCreateStyles as styles } from "./order-create-styles";

export function OrderCreateSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading the order form" className={styles.page}>
      <div className={styles.header}>
        <div className="flex flex-col gap-2">
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-8 w-40" />
          <Skeleton className="h-4 w-24" />
        </div>
        <div className="flex gap-2.5">
          <Skeleton className="h-10 w-24 rounded-lg" />
          <Skeleton className="h-10 w-32 rounded-lg" />
        </div>
      </div>
      <div className={styles.columns}>
        <div className={styles.main}>
          <Skeleton className="h-170 rounded-xl" />
          <Skeleton className="h-70 rounded-xl" />
        </div>
        <div className={styles.side}>
          <Skeleton className="h-65 rounded-xl" />
          <Skeleton className="h-110 rounded-xl" />
        </div>
      </div>
    </div>
  );
}
