import { Skeleton } from "@/components/ui/skeleton"

export function FileExplorerSkeleton() {
  return (
    <div className="p-2 space-y-2">
      {[...Array(8)].map((_, i) => (
        <div key={i} className="flex items-center gap-2" style={{ paddingLeft: `${8 + (i % 3) * 16}px` }}>
          <Skeleton className="w-4 h-4" />
          <Skeleton className="h-4 flex-1" />
        </div>
      ))}
    </div>
  )
}
