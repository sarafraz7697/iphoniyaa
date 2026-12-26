import { Skeleton } from "@/components/ui/misc";

export function PageSkeleton() {
  return (
    <div role="status" className="shell space-y-4 py-6">
      <span className="sr-only">در حال بارگذاری</span>
      <Skeleton className="h-6 w-48" />
      <Skeleton className="h-10 w-2/3" />
      <Skeleton className="h-96" />
    </div>
  );
}
