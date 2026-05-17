export default function WorkLoading() {
  return (
    <section className="container-tight pt-32 pb-28 md:pt-44 md:pb-40">
      <div className="mb-16 space-y-4">
        <div className="skeleton h-4 w-24 rounded-full" />
        <div className="skeleton h-14 w-1/2 rounded-xl" />
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="rounded-3xl border border-line bg-bg-card overflow-hidden">
            <div className="skeleton aspect-[16/9] w-full" />
            <div className="flex flex-col gap-3 p-8">
              <div className="skeleton h-3 w-20 rounded-full" />
              <div className="skeleton h-7 w-3/4 rounded" />
              <div className="skeleton h-4 w-full rounded" />
              <div className="skeleton h-4 w-2/3 rounded" />
              <div className="mt-2 flex gap-2">
                {[40, 56, 48].map((w) => (
                  <div key={w} className={`skeleton h-6 w-${w === 40 ? '10' : w === 56 ? '14' : '12'} rounded-full`} />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
