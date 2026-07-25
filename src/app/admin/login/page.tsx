import Link from "next/link";
import { redirect } from "next/navigation";

import { AdminLoginForm } from "@/components/admin/admin-login-form";
import { createClient } from "@/lib/supabase/server";

const securityPoints = [
  {
    title: "Protected access",
    description:
      "Only the authorised demo administrator can access the lead workspace.",
  },
  {
    title: "Persistent sessions",
    description:
      "Secure authentication keeps the admin signed in across page refreshes.",
  },
  {
    title: "Database security",
    description:
      "Supabase Row Level Security protects lead records and status updates.",
  },
];

const workflowItems = [
  {
    label: "New enquiries",
    value: "Captured",
  },
  {
    label: "Customer follow-up",
    value: "Organised",
  },
  {
    label: "Lead progress",
    value: "Trackable",
  },
];

export default async function AdminLoginPage() {
  const supabase = await createClient();

  const { data } = await supabase.auth.getClaims();

  if (data?.claims?.sub) {
    redirect("/admin");
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#0b162a] px-5 py-6 text-[#f8fafc] sm:px-8 sm:py-8 lg:px-10">
      {/* Background atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute left-[-10rem] top-[-10rem] size-[28rem] rounded-full bg-[#83828a]/10 blur-[110px]" />

        <div className="absolute right-[-12rem] top-[15%] size-[32rem] rounded-full bg-[#4a4959]/20 blur-[130px]" />

        <div className="absolute bottom-[-18rem] left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-[#bcbcbc]/8 blur-[140px]" />

        <div className="absolute inset-0 bg-[linear-gradient(rgba(188,188,188,0.028)_1px,transparent_1px),linear-gradient(90deg,rgba(188,188,188,0.028)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:linear-gradient(to_bottom,black,transparent_88%)]" />
      </div>

      <div className="relative mx-auto flex min-h-[calc(100vh-3rem)] max-w-7xl flex-col">
        {/* Top navigation */}
        <header className="flex items-center justify-between gap-4">
          <Link
            href="/"
            aria-label="Return to NorthPeak Digital website"
            className="group inline-flex items-center gap-3 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#bcbcbc]"
          >
            <span className="grid size-10 place-items-center rounded-xl border border-[#bcbcbc]/25 bg-[#2a2d40]/80 text-sm font-black text-[#f8fafc] shadow-[0_12px_30px_rgba(0,0,0,0.28)] backdrop-blur transition group-hover:-translate-y-0.5 group-hover:border-[#bcbcbc]/50 group-hover:bg-[#4a4959]/70">
              N
            </span>

            <span>
              <span className="block text-sm font-extrabold tracking-tight text-[#f8fafc] sm:text-base">
                NorthPeak Digital
              </span>

              <span className="hidden text-[11px] font-medium text-[#83828a] sm:block">
                LeadDesk administration
              </span>
            </span>
          </Link>

          <Link
            href="/"
            className="inline-flex min-h-10 items-center justify-center rounded-xl border border-[#bcbcbc]/20 bg-[#2a2d40]/60 px-4 py-2 text-xs font-bold text-[#bcbcbc] backdrop-blur transition hover:-translate-y-0.5 hover:border-[#bcbcbc]/45 hover:bg-[#4a4959]/55 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#bcbcbc] sm:text-sm"
          >
            <span
              aria-hidden="true"
              className="mr-2"
            >
              ←
            </span>
            Public website
          </Link>
        </header>

        <div className="grid flex-1 items-center gap-12 py-12 lg:grid-cols-[1.05fr_0.75fr] lg:gap-16 lg:py-14">
          {/* Left content */}
          <section className="fade-up max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#bcbcbc]/20 bg-[#2a2d40]/55 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#bcbcbc] backdrop-blur">
              <span
                aria-hidden="true"
                className="relative flex size-2"
              >
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-300 opacity-40" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-300" />
              </span>

              Secure admin workspace
            </div>

            <h1 className="silver-text mt-7 max-w-2xl text-4xl font-extrabold leading-[1.08] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
              Every customer enquiry, organised in one protected workspace.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-[#bcbcbc] sm:text-lg sm:leading-8">
              Review lead context, search customer requests, and move
              opportunities from new enquiry to completed follow-up
              without losing important information.
            </p>

            <div className="mt-9 grid gap-3 sm:grid-cols-3">
              {workflowItems.map((item, index) => (
                <article
                  key={item.label}
                  className={`premium-card fade-up rounded-2xl p-4 ${
                    index === 0
                      ? "fade-up-delay-1"
                      : index === 1
                        ? "fade-up-delay-2"
                        : "fade-up-delay-3"
                  }`}
                >
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#83828a]">
                    {item.label}
                  </p>

                  <p className="mt-2 text-sm font-extrabold text-[#f8fafc]">
                    {item.value}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-8 space-y-3">
              {securityPoints.map((point, index) => (
                <article
                  key={point.title}
                  className={`group flex gap-4 rounded-2xl border border-transparent p-3 transition hover:border-[#bcbcbc]/15 hover:bg-[#2a2d40]/35 ${
                    index === 0
                      ? "fade-up fade-up-delay-2"
                      : index === 1
                        ? "fade-up fade-up-delay-3"
                        : "fade-up fade-up-delay-4"
                  }`}
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-[#bcbcbc]/20 bg-[#2a2d40]/75 text-sm font-black text-[#bcbcbc] transition group-hover:border-[#bcbcbc]/40 group-hover:bg-[#4a4959]/65 group-hover:text-white">
                    {index + 1}
                  </span>

                  <div>
                    <h2 className="text-sm font-extrabold text-[#f8fafc]">
                      {point.title}
                    </h2>

                    <p className="mt-1 text-sm leading-6 text-[#83828a]">
                      {point.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Login card */}
          <section className="relative fade-up fade-up-delay-2 lg:justify-self-end">
            <div
              aria-hidden="true"
              className="absolute -inset-5 rounded-[2.4rem] bg-[#bcbcbc]/6 blur-2xl"
            />

            <div className="glass-surface relative w-full max-w-lg overflow-hidden rounded-[2rem] p-6 sm:p-8">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#bcbcbc]/70 to-transparent"
              />

              <div
                aria-hidden="true"
                className="absolute right-[-5rem] top-[-5rem] size-48 rounded-full bg-[#83828a]/15 blur-3xl"
              />

              <div className="relative">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#bcbcbc]">
                      Admin access
                    </p>

                    <h2 className="silver-text mt-3 text-3xl font-extrabold tracking-[-0.035em] sm:text-4xl">
                      Welcome back.
                    </h2>
                  </div>

                  <span
                    aria-hidden="true"
                    className="grid size-12 shrink-0 place-items-center rounded-2xl border border-[#bcbcbc]/20 bg-[#2a2d40]/80 text-xl text-[#d7d7d9] shadow-[0_14px_35px_rgba(0,0,0,0.22)]"
                  >
                    ◈
                  </span>
                </div>

                <p className="mt-4 text-sm leading-6 text-[#bcbcbc]">
                  Enter the dedicated demo administrator credentials to
                  access protected lead records and workflow controls.
                </p>

                <div className="soft-divider my-7" />

                <AdminLoginForm />

                <div className="mt-7 rounded-2xl border border-[#bcbcbc]/15 bg-[#131c31]/65 p-4">
                  <div className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg bg-[#bcbcbc]/10 text-sm text-[#d7d7d9]"
                    >
                      ⌁
                    </span>

                    <div>
                      <p className="text-xs font-bold text-[#f8fafc]">
                        Authorised access only
                      </p>

                      <p className="mt-1 text-xs leading-5 text-[#83828a]">
                        Public account registration is disabled. Only the
                        existing demo administrator can sign in.
                      </p>
                    </div>
                  </div>
                </div>

                <Link
                  href="/"
                  className="mt-6 inline-flex w-full items-center justify-center rounded-xl py-2 text-sm font-semibold text-[#83828a] transition hover:text-[#f8fafc] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#bcbcbc]"
                >
                  <span
                    aria-hidden="true"
                    className="mr-2"
                  >
                    ←
                  </span>
                  Return to public website
                </Link>
              </div>
            </div>
          </section>
        </div>

        <footer className="flex flex-col gap-2 border-t border-[#bcbcbc]/10 py-5 text-xs text-[#83828a] sm:flex-row sm:items-center sm:justify-between">
          <p>LeadDesk Mini · Protected administration</p>

          <p>NorthPeak Digital · Fictional business demonstration</p>
        </footer>
      </div>
    </main>
  );
}