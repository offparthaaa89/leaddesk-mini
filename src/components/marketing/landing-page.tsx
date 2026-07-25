import { LeadForm } from "@/components/marketing/lead-form";

const services = [
  {
    number: "01",
    title: "Conversion-focused websites",
    description:
      "Clear positioning, purposeful page structure, and strong calls to action designed around how customers actually make decisions.",
    outcome: "Best for businesses with an unclear or outdated website.",
  },
  {
    number: "02",
    title: "Campaign landing pages",
    description:
      "Focused pages for specific offers, advertisements, launches, or customer segments without the distraction of a full website.",
    outcome: "Best for testing or promoting one defined offer.",
  },
  {
    number: "03",
    title: "Lead-capture systems",
    description:
      "Reliable enquiry forms and lightweight lead workflows that prevent valuable customer requests from becoming lost messages.",
    outcome: "Best for teams managing enquiries manually.",
  },
];

const processSteps = [
  {
    number: "1",
    title: "Clarify the commercial goal",
    description:
      "We identify the customer, the buying problem, and the action the website must generate before discussing visual design.",
  },
  {
    number: "2",
    title: "Design the enquiry journey",
    description:
      "We structure the message, proof, services, and calls to action around the questions a serious buyer needs answered.",
  },
  {
    number: "3",
    title: "Build, test, and hand over",
    description:
      "The final experience is tested across devices, documented clearly, and delivered without unnecessary technical complexity.",
  },
];

const trustPoints = [
  {
    title: "Clear scope",
    description:
      "You know what is being delivered, what is not included, and which business problem each part is intended to solve.",
  },
  {
    title: "Visible progress",
    description:
      "Decisions are reviewed at practical checkpoints so the project does not disappear into an unexplained black box.",
  },
  {
    title: "Practical handover",
    description:
      "The finished website is structured so another developer or internal team can understand and maintain it.",
  },
];

export function PublicLandingPage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-50 text-slate-950">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07111f]/95 text-white backdrop-blur">
        <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          <a
            href="#top"
            className="inline-flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400"
            aria-label="NorthPeak Digital home"
          >
            <span
              aria-hidden="true"
              className="grid size-9 place-items-center rounded-xl bg-blue-500 text-sm font-black text-white shadow-lg shadow-blue-950/30"
            >
              N
            </span>

            <span className="text-sm font-extrabold tracking-tight sm:text-base">
              NorthPeak Digital
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 md:flex"
          >
            <a
              href="#services"
              className="text-sm font-medium text-slate-300 transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400"
            >
              Services
            </a>

            <a
              href="#process"
              className="text-sm font-medium text-slate-300 transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400"
            >
              Process
            </a>

            <a
              href="#approach"
              className="text-sm font-medium text-slate-300 transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400"
            >
              Why us
            </a>
          </nav>

          <a
            href="#contact"
            className="inline-flex min-h-10 items-center justify-center rounded-lg bg-white px-4 py-2 text-xs font-bold text-slate-950 transition hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 sm:text-sm"
          >
            Start a project
          </a>
        </div>
      </header>

      <main id="top">
        <section className="relative overflow-hidden bg-[#07111f] text-white">
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-8 size-80 -translate-x-1/2 rounded-full bg-blue-500/20 blur-3xl"
          />

          <div
            aria-hidden="true"
            className="absolute -right-32 bottom-0 size-80 rounded-full bg-cyan-400/10 blur-3xl"
          />

          <div className="relative mx-auto grid max-w-7xl gap-14 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:px-10 lg:py-24">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-blue-400/10 px-3 py-1.5 text-xs font-semibold text-blue-100">
                <span
                  aria-hidden="true"
                  className="size-2 rounded-full bg-blue-400"
                />
                Strategy, design, and development
              </div>

              <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl">
                Turn more website visits into qualified enquiries.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
                NorthPeak Digital builds clear, conversion-focused websites and
                lead systems for service businesses that have outgrown generic
                templates and unreliable contact forms.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#contact"
                  className="inline-flex min-h-12 items-center justify-center rounded-xl bg-blue-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-950/40 transition hover:bg-blue-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300"
                >
                  Discuss your project
                  <span aria-hidden="true" className="ml-2">
                    →
                  </span>
                </a>

                <a
                  href="#services"
                  className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-bold text-white transition hover:border-white/25 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300"
                >
                  Explore our services
                </a>
              </div>

              <p className="mt-5 text-sm leading-6 text-slate-400">
                Built for founders and service teams that need clearer
                positioning, better enquiries, and a website they can actually
                maintain.
              </p>
            </div>

            <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
              <div className="rounded-[2rem] border border-white/10 bg-white/5 p-3 shadow-2xl shadow-black/30 backdrop-blur sm:p-4">
                <div className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-slate-950">
                  <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                    <div className="flex items-center gap-2">
                      <span className="size-2.5 rounded-full bg-red-400" />
                      <span className="size-2.5 rounded-full bg-amber-300" />
                      <span className="size-2.5 rounded-full bg-emerald-400" />
                    </div>

                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                      Enquiry journey
                    </span>
                  </div>

                  <div className="p-5 sm:p-7">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-300">
                          Website objective
                        </p>

                        <h2 className="mt-2 text-xl font-bold text-white sm:text-2xl">
                          Make the next action obvious.
                        </h2>
                      </div>

                      <div
                        aria-hidden="true"
                        className="grid size-11 place-items-center rounded-xl bg-blue-500/15 text-lg text-blue-300"
                      >
                        ↗
                      </div>
                    </div>

                    <div className="mt-7 space-y-3">
                      {[
                        {
                          label: "Clear business offer",
                          detail: "Visitors understand the value quickly",
                        },
                        {
                          label: "Focused call to action",
                          detail: "No searching for the next step",
                        },
                        {
                          label: "Qualified enquiry form",
                          detail: "The business receives useful context",
                        },
                      ].map((item, index) => (
                        <div
                          key={item.label}
                          className="flex gap-4 rounded-2xl border border-white/10 bg-white/5 p-4"
                        >
                          <span
                            aria-hidden="true"
                            className="grid size-9 shrink-0 place-items-center rounded-xl bg-white/10 text-xs font-extrabold text-blue-200"
                          >
                            {index + 1}
                          </span>

                          <div>
                            <p className="text-sm font-bold text-white">
                              {item.label}
                            </p>
                            <p className="mt-1 text-xs leading-5 text-slate-400">
                              {item.detail}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-5 rounded-2xl bg-blue-500 p-5 text-white">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-100">
                        Business outcome
                      </p>
                      <p className="mt-2 text-base font-bold">
                        Fewer lost opportunities and more useful customer
                        conversations.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-6 -left-3 hidden max-w-52 rounded-2xl border border-slate-200 bg-white p-4 text-slate-950 shadow-xl sm:block lg:-left-8">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-blue-700">
                  No decoration-first design
                </p>
                <p className="mt-2 text-sm font-semibold leading-5">
                  Every section must earn its place in the customer journey.
                </p>
              </div>
            </div>
          </div>

          <div className="relative border-t border-white/10">
            <div className="mx-auto grid max-w-7xl divide-y divide-white/10 px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-8 lg:px-10">
              {[
                ["Faster pages", "Performance supports trust and retention."],
                ["Clearer offers", "Customers understand what they are buying."],
                ["Useful enquiries", "Forms collect context, not just contact details."],
              ].map(([title, description]) => (
                <div key={title} className="py-5 sm:px-6 sm:first:pl-0">
                  <p className="text-sm font-bold text-white">{title}</p>
                  <p className="mt-1 text-xs leading-5 text-slate-400">
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="services"
          aria-labelledby="services-title"
          className="scroll-mt-24 bg-white py-20 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.16em] text-blue-700">
                  What we build
                </p>

                <h2
                  id="services-title"
                  className="mt-4 text-3xl font-extrabold tracking-[-0.035em] text-slate-950 sm:text-4xl"
                >
                  Digital experiences designed around a commercial objective.
                </h2>
              </div>

              <p className="max-w-2xl text-base leading-7 text-slate-600 lg:justify-self-end">
                We do not begin with colours, animations, or fashionable
                layouts. We begin with the customer problem, the offer, and the
                action your business needs the website to generate.
              </p>
            </div>

            <div className="mt-12 grid gap-5 lg:grid-cols-3">
              {services.map((service) => (
                <article
                  key={service.title}
                  className="group flex min-h-full flex-col rounded-3xl border border-slate-200 bg-slate-50 p-6 transition hover:-translate-y-1 hover:border-blue-200 hover:bg-white hover:shadow-xl hover:shadow-slate-200/60 sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-extrabold text-blue-700">
                      {service.number}
                    </span>

                    <span
                      aria-hidden="true"
                      className="text-xl text-slate-300 transition group-hover:text-blue-600"
                    >
                      ↗
                    </span>
                  </div>

                  <h3 className="mt-8 text-xl font-bold tracking-tight text-slate-950">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {service.description}
                  </p>

                  <p className="mt-7 border-t border-slate-200 pt-5 text-xs font-semibold leading-5 text-slate-500">
                    {service.outcome}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="process"
          aria-labelledby="process-title"
          className="scroll-mt-24 bg-slate-100 py-20 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-blue-700">
                How the work moves
              </p>

              <h2
                id="process-title"
                className="mt-4 text-3xl font-extrabold tracking-[-0.035em] text-slate-950 sm:text-4xl"
              >
                A practical process with fewer surprises.
              </h2>

              <p className="mt-5 text-base leading-7 text-slate-600">
                Strong websites come from clear decisions, not endless design
                rounds. Each stage exists to reduce risk before the next stage
                begins.
              </p>
            </div>

            <ol className="mt-12 grid gap-5 lg:grid-cols-3">
              {processSteps.map((step) => (
                <li
                  key={step.number}
                  className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-7"
                >
                  <span className="grid size-11 place-items-center rounded-2xl bg-slate-950 text-sm font-extrabold text-white">
                    {step.number}
                  </span>

                  <h3 className="mt-7 text-xl font-bold text-slate-950">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          id="approach"
          aria-labelledby="approach-title"
          className="scroll-mt-24 bg-[#07111f] py-20 text-white sm:py-24"
        >
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:px-10">
            <div className="max-w-xl">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-blue-300">
                Built for real business constraints
              </p>

              <h2
                id="approach-title"
                className="mt-4 text-3xl font-extrabold tracking-[-0.035em] sm:text-4xl"
              >
                Professional delivery should feel understandable.
              </h2>

              <p className="mt-5 text-base leading-7 text-slate-300">
                You should not need technical expertise to understand where the
                project stands, why a decision was made, or what your team will
                receive at handover.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {trustPoints.map((point) => (
                <article
                  key={point.title}
                  className="rounded-3xl border border-white/10 bg-white/5 p-5 sm:p-6"
                >
                  <span
                    aria-hidden="true"
                    className="grid size-9 place-items-center rounded-xl bg-blue-500/15 text-sm font-bold text-blue-300"
                  >
                    ✓
                  </span>

                  <h3 className="mt-6 text-lg font-bold text-white">
                    {point.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-400">
                    {point.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="contact"
          aria-labelledby="contact-title"
          className="scroll-mt-24 bg-slate-50 py-20 sm:py-24"
        >
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:px-10">
            <div className="max-w-xl lg:sticky lg:top-28">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-blue-700">
                Start with the problem
              </p>

              <h2
                id="contact-title"
                className="mt-4 text-3xl font-extrabold tracking-[-0.035em] text-slate-950 sm:text-4xl"
              >
                Let&apos;s understand what your website needs to accomplish.
              </h2>

              <p className="mt-5 text-base leading-7 text-slate-600">
                A useful enquiry gives us enough context to suggest a sensible
                next step—not simply send you a generic sales response.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  "Your current business or product context",
                  "The problem your existing website is not solving",
                  "The result you would consider a successful outcome",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-blue-100 text-xs font-bold text-blue-700"
                    >
                      ✓
                    </span>

                    <p className="text-sm font-semibold leading-6 text-slate-700">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <LeadForm />
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-7 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
          <p>© 2026 NorthPeak Digital. Fictional business demonstration.</p>

          <a
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-slate-700 underline decoration-slate-300 underline-offset-4 transition hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
          >
            Built for Digital Heroes Training Task
          </a>
        </div>
      </footer>
    </div>
  );
}