import { Skeleton } from './skeleton'

export function ChatSkeleton() {
  return (
    <div className="bg-white rounded-3xl shadow-lg border p-4 h-[430px] flex flex-col">
      {/* Messages */}
      <div className="flex-1 space-y-3 overflow-hidden">
        {/* Left message */}
        <div className="flex items-start gap-2">
          <Skeleton className="h-8 w-8 rounded-full" />
          <Skeleton className="h-4 w-[60%] rounded-xl" />
        </div>

        {/* Right message */}
        <div className="flex items-start justify-end gap-2">
          <Skeleton className="h-4 w-[50%] rounded-xl" />
          <Skeleton className="h-8 w-8 rounded-full" />
        </div>

        {/* Left message */}
        <div className="flex items-start gap-2">
          <Skeleton className="h-8 w-8 rounded-full" />
          <Skeleton className="h-4 w-[40%] rounded-xl" />
        </div>

        {/* Longer message */}
        <div className="flex items-start gap-2">
          <Skeleton className="h-8 w-8 rounded-full" />
          <Skeleton className="h-10 w-[70%] rounded-xl" />
        </div>
      </div>

      {/* Input Skeleton */}
      <div className="flex gap-2 mt-3 border-t pt-3">
        <Skeleton className="h-10 flex-1 rounded-md" />
        <Skeleton className="h-10 w-10 rounded-md" />
      </div>
    </div>
  )
}
