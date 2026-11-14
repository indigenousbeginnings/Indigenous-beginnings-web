import { cn } from "@/lib/utils";

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn("animate-pulse rounded-md bg-line/70", className)}
      aria-hidden="true"
    />
  );
}

export function WorkshopCardSkeleton() {
  return (
    <div className="space-y-3 border-t border-line pt-5">
      <Skeleton className="h-4 w-24" />
      <Skeleton className="h-7 w-3/4" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-2/3" />
      <Skeleton className="h-12 w-36" />
    </div>
  );
}

export function PageHeaderSkeleton() {
  return (
    <div className="space-y-3 py-8">
      <Skeleton className="h-10 w-64" />
      <Skeleton className="h-5 w-full max-w-xl" />
    </div>
  );
}
