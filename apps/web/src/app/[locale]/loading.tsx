export default function HomeLoading() {
  return (
    <div className="container-tight pt-32 pb-28 md:pt-44 md:pb-40 space-y-16">
      {/* Hero skeleton */}
      <div className="space-y-6">
        <div className="skeleton h-4 w-48 rounded-full" />
        <div className="skeleton h-20 w-full max-w-2xl rounded-xl" />
        <div className="skeleton h-20 w-3/4 max-w-xl rounded-xl" />
        <div className="skeleton h-5 w-96 rounded-lg" />
        <div className="flex gap-4">
          <div className="skeleton h-12 w-36 rounded-full" />
          <div className="skeleton h-12 w-36 rounded-full" />
        </div>
      </div>
      {/* Stats skeleton */}
      <div className="grid grid-cols-2 gap-px md:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="skeleton h-28 rounded-none" />
        ))}
      </div>
    </div>
  );
}
