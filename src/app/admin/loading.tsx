export default function AdminLoading() {
    return (
      <main className="min-h-screen bg-slate-100">
        <div className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
            <div className="h-5 w-32 animate-pulse rounded bg-slate-200" />
            <div className="h-10 w-24 animate-pulse rounded-xl bg-slate-200" />
          </div>
        </div>
  
        <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-10 lg:px-10">
          <div className="h-5 w-32 animate-pulse rounded bg-slate-200" />
          <div className="mt-4 h-10 w-72 max-w-full animate-pulse rounded bg-slate-200" />
  
          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {Array.from({ length: 4 }).map(
              (_, index) => (
                <div
                  key={index}
                  className="h-32 animate-pulse rounded-2xl border border-slate-200 bg-white"
                />
              ),
            )}
          </div>
  
          <div className="mt-6 h-96 animate-pulse rounded-3xl border border-slate-200 bg-white" />
        </div>
      </main>
    );
  }