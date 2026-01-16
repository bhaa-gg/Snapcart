export const GrocerySkeleton = () => {
  return (
    <div
      className="
        bg-white dark:bg-zinc-900
        rounded-2xl overflow-hidden flex flex-col
        border border-gray-100 dark:border-zinc-800
        shadow-sm
        animate-pulse
      "
    >
      {/* Image */}
      <div
        className="
          relative w-full aspect-4/3
          bg-gray-200 dark:bg-zinc-800
        "
      />

      {/* Content */}
      <div className="p-4 flex flex-col flex-1 space-y-2">
        {/* Category */}
        <div className="h-3 w-24 rounded bg-gray-200 dark:bg-zinc-700" />

        {/* Name */}
        <div className="h-5 w-3/4 rounded bg-gray-200 dark:bg-zinc-700" />

        {/* Unit & Price */}
        <div className="flex items-center justify-between mt-2">
          <div className="h-4 w-16 rounded-full bg-gray-200 dark:bg-zinc-700" />
          <div className="h-5 w-20 rounded bg-gray-200 dark:bg-zinc-700" />
        </div>

        {/* Button */}
        <div className="h-10 mt-4 rounded bg-gray-200 dark:bg-zinc-700" />
      </div>
    </div>
  )
}
