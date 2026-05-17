export default function JournalLoading() {
  return (
    <section className="container-tight pt-32 pb-28 md:pt-44 md:pb-40">
      <div className="mb-16 space-y-4">
        <div className="skeleton h-4 w-24 rounded-full" />
        <div className="skeleton h-14 w-2/3 rounded-xl" />
        <div className="skeleton h-5 w-96 rounded-lg" />
      </div>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="flex flex-col rounded-2xl border border-line bg-bg-raised overflow-hidden">
            <div className="skeleton aspect-[16/9] w-full" />
            <div className="flex flex-col gap-3 p-6">
              <div className="skeleton h-5 w-full rounded" />
              <div className="skeleton h-4 w-3/4 rounded" />
              <div className="skeleton h-4 w-1/2 rounded" />
              <div className="mt-2 flex justify-between">
                <div className="skeleton h-3 w-20 rounded" />
                <div className="skeleton h-3 w-24 rounded" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
