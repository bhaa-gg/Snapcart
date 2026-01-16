export const OrderSkeleton = () => {
  return (
    <div
      className="
        border border-gray-100 dark:border-zinc-800
        rounded-2xl
        bg-white dark:bg-zinc-900
        shadow-md
        overflow-hidden
        animate-pulse
      "
    >
      {/* Header */}
      <div
        className="
          flex flex-col md:flex-row justify-between items-start md:items-center gap-3
          border-b border-gray-100 dark:border-zinc-800
          px-5 py-4
          bg-linear-to-r from-yellow-50 to-white
          dark:from-zinc-800 dark:to-zinc-900
        "
      >
        <div className="space-y-2">
          <div className="h-4 w-36 rounded bg-gray-200 dark:bg-zinc-700" />
          <div className="h-3 w-24 rounded bg-gray-200 dark:bg-zinc-700" />
        </div>

        <div className="flex gap-2">
          <div className="h-6 w-14 rounded-full bg-gray-200 dark:bg-zinc-700" />
          <div className="h-6 w-18 rounded-full bg-gray-200 dark:bg-zinc-700" />
        </div>
      </div>

      {/* Body */}
      <div className="p-5 space-y-4">
        <div className="h-4 w-40 rounded bg-gray-200 dark:bg-zinc-700" />
        <div className="h-4 w-full rounded bg-gray-200 dark:bg-zinc-700" />

        <div className="border-t border-gray-200 dark:border-zinc-800 pt-3">
          <div className="h-4 w-32 rounded bg-gray-200 dark:bg-zinc-700" />
        </div>

        <div className="space-y-3">
          {[1, 2].map((i) => (
            <div
              key={i}
              className="
                flex justify-between items-center
                bg-gray-50 dark:bg-zinc-800
                px-3 py-2 rounded-xl
              "
            >
              <div className="flex items-center gap-3">
                <div className="size-12 rounded-lg bg-gray-200 dark:bg-zinc-700" />
                <div className="space-y-2">
                  <div className="h-3 w-28 rounded bg-gray-200 dark:bg-zinc-700" />
                  <div className="h-3 w-20 rounded bg-gray-200 dark:bg-zinc-700" />
                </div>
              </div>

              <div className="h-4 w-14 rounded bg-gray-200 dark:bg-zinc-700" />
            </div>
          ))}
        </div>

        <div className="border-t border-gray-200 dark:border-zinc-800 pt-3 flex justify-between">
          <div className="h-4 w-28 rounded bg-gray-200 dark:bg-zinc-700" />
          <div className="h-4 w-20 rounded bg-gray-200 dark:bg-zinc-700" />
        </div>
      </div>
    </div>
  )
}
