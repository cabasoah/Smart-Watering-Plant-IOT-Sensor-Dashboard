export function SensorSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
      {[...Array(4)].map((_, index) => (
        <div
          key={index}
          className="animate-pulse rounded-xl border-2 border-gray-200 bg-white p-6"
        >
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-gray-200" />
              <div>
                <div className="h-4 w-20 rounded bg-gray-200" />
                <div className="mt-2 h-8 w-24 rounded bg-gray-200" />
              </div>
            </div>
            <div className="h-3 w-3 rounded-full bg-gray-200" />
          </div>
        </div>
      ))}
    </div>
  )
}
