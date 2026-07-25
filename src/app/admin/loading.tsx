export default function AdminLoading() {
    return (
      <main
        aria-busy="true"
        aria-label="Loading admin dashboard"
        className="relative min-h-screen overflow-x-hidden bg-[#0b162a] text-[#f8fafc]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0"
        >
          <div className="absolute -left-40 -top-40 size-[34rem] rounded-full bg-[#83828a]/10 blur-[130px]" />
  
          <div className="absolute -right-48 top-[20%] size-[38rem] rounded-full bg-[#4a4959]/20 blur-[150px]" />
  
          <div className="absolute bottom-[-18rem] left-1/2 size-[42rem] -translate-x-1/2 rounded-full bg-[#bcbcbc]/6 blur-[160px]" />
  
          <div className="absolute inset-0 bg-[linear-gradient(rgba(188,188,188,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(188,188,188,0.025)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:linear-gradient(to_bottom,black,transparent_92%)]" />
        </div>
  
        <header className="relative z-20 border-b border-[#bcbcbc]/10 bg-[#0b162a]/88 backdrop-blur-xl">
          <div className="mx-auto flex min-h-20 max-w-[90rem] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
            <div className="flex items-center gap-3">
              <div className="size-10 animate-pulse rounded-xl border border-[#bcbcbc]/15 bg-[#2a2d40]/75" />
  
              <div>
                <div className="h-4 w-28 animate-pulse rounded bg-[#4a4959]/70" />
  
                <div className="mt-2 hidden h-2.5 w-24 animate-pulse rounded bg-[#2a2d40] sm:block" />
              </div>
            </div>
  
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="hidden h-11 w-52 animate-pulse rounded-xl border border-[#bcbcbc]/10 bg-[#2a2d40]/45 lg:block" />
  
              <div className="hidden h-10 w-32 animate-pulse rounded-xl border border-[#bcbcbc]/10 bg-[#2a2d40]/55 sm:block" />
  
              <div className="h-10 w-24 animate-pulse rounded-xl border border-[#bcbcbc]/10 bg-[#2a2d40]/60" />
            </div>
          </div>
  
          <div className="h-px bg-gradient-to-r from-transparent via-[#bcbcbc]/20 to-transparent" />
        </header>
  
        <div className="relative mx-auto max-w-[90rem] px-5 py-7 sm:px-8 sm:py-9 lg:px-10 lg:py-10">
          <div className="mb-5 h-10 w-full animate-pulse rounded-xl border border-[#bcbcbc]/10 bg-[#2a2d40]/35 lg:hidden" />
  
          <section className="space-y-6">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <div className="h-7 w-52 animate-pulse rounded-full border border-[#bcbcbc]/10 bg-[#2a2d40]/50" />
  
                <div className="mt-4 h-11 w-80 max-w-full animate-pulse rounded-xl bg-[#4a4959]/55 sm:h-12 sm:w-[26rem]" />
  
                <div className="mt-4 h-4 w-full max-w-xl animate-pulse rounded bg-[#2a2d40]/75" />
  
                <div className="mt-2 h-4 w-4/5 max-w-lg animate-pulse rounded bg-[#2a2d40]/55" />
              </div>
  
              <div className="h-16 w-full animate-pulse rounded-2xl border border-[#bcbcbc]/10 bg-[#2a2d40]/40 lg:w-64" />
            </div>
  
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {Array.from({ length: 4 }).map(
                (_, index) => (
                  <article
                    key={index}
                    className="relative h-44 overflow-hidden rounded-2xl border border-[#bcbcbc]/12 bg-[#2a2d40]/45 p-5 shadow-[0_18px_50px_rgba(0,0,0,0.18)]"
                  >
                    <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#bcbcbc]/8 to-transparent" />
  
                    <div className="relative flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="h-4 w-20 animate-pulse rounded bg-[#4a4959]/70" />
  
                        <div className="mt-4 h-9 w-14 animate-pulse rounded bg-[#83828a]/35" />
                      </div>
  
                      <div className="size-10 animate-pulse rounded-xl border border-[#bcbcbc]/10 bg-[#131c31]/70" />
                    </div>
  
                    <div className="mt-4 h-3 w-32 animate-pulse rounded bg-[#2a2d40]" />
  
                    <div className="mt-6 h-1.5 w-full animate-pulse rounded-full bg-[#131c31]/80" />
                  </article>
                ),
              )}
            </div>
  
            <div className="overflow-hidden rounded-[2rem] border border-[#bcbcbc]/12 bg-[#131c31]/75 shadow-[0_22px_70px_rgba(0,0,0,0.24)]">
              <div className="border-b border-[#bcbcbc]/10 p-5 sm:p-6">
                <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <div className="h-3 w-28 animate-pulse rounded bg-[#2a2d40]" />
  
                    <div className="mt-3 h-6 w-36 animate-pulse rounded bg-[#4a4959]/60" />
  
                    <div className="mt-3 h-3 w-44 animate-pulse rounded bg-[#2a2d40]/75" />
                  </div>
  
                  <div className="h-11 w-full animate-pulse rounded-xl border border-[#bcbcbc]/10 bg-[#0b162a]/70 lg:max-w-xl" />
                </div>
              </div>
  
              <div className="hidden lg:block">
                <div className="grid grid-cols-[1.35fr_1fr_2fr_1fr_0.8fr_1fr] gap-4 border-b border-[#bcbcbc]/10 bg-[#131c31]/85 px-5 py-4">
                  {Array.from({ length: 6 }).map(
                    (_, index) => (
                      <div
                        key={index}
                        className="h-3 animate-pulse rounded bg-[#2a2d40]"
                      />
                    ),
                  )}
                </div>
  
                {Array.from({ length: 4 }).map(
                  (_, rowIndex) => (
                    <div
                      key={rowIndex}
                      className="grid grid-cols-[1.35fr_1fr_2fr_1fr_0.8fr_1fr] gap-4 border-b border-[#bcbcbc]/8 px-5 py-5 last:border-b-0"
                    >
                      {Array.from({
                        length: 6,
                      }).map((__, cellIndex) => (
                        <div
                          key={cellIndex}
                          className="space-y-2"
                        >
                          <div className="h-3 w-full animate-pulse rounded bg-[#2a2d40]/80" />
  
                          {cellIndex === 0 && (
                            <div className="h-3 w-4/5 animate-pulse rounded bg-[#2a2d40]/55" />
                          )}
                        </div>
                      ))}
                    </div>
                  ),
                )}
              </div>
  
              <div className="grid gap-4 p-4 lg:hidden sm:p-5">
                {Array.from({ length: 3 }).map(
                  (_, index) => (
                    <article
                      key={index}
                      className="rounded-2xl border border-[#bcbcbc]/10 bg-[#2a2d40]/40 p-5"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="h-4 w-32 animate-pulse rounded bg-[#4a4959]/65" />
  
                          <div className="mt-2 h-3 w-44 max-w-full animate-pulse rounded bg-[#2a2d40]" />
                        </div>
  
                        <div className="h-7 w-20 animate-pulse rounded-full bg-[#2a2d40]/80" />
                      </div>
  
                      <div className="mt-5 grid gap-3 sm:grid-cols-2">
                        <div className="h-16 animate-pulse rounded-xl bg-[#131c31]/65" />
  
                        <div className="h-16 animate-pulse rounded-xl bg-[#131c31]/65" />
                      </div>
  
                      <div className="mt-5 h-16 animate-pulse rounded-xl bg-[#131c31]/55" />
  
                      <div className="mt-5 h-10 animate-pulse rounded-xl bg-[#2a2d40]/75" />
                    </article>
                  ),
                )}
              </div>
            </div>
          </section>
        </div>
  
        <span className="sr-only">
          Loading the secure LeadDesk admin dashboard.
        </span>
      </main>
    );
  }