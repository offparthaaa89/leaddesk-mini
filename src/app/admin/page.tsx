import Link from "next/link";
import { redirect } from "next/navigation";

import { LeadDashboard } from "@/components/admin/lead-dashboard";
import { LogoutButton } from "@/components/admin/logout-button";
import { createClient } from "@/lib/supabase/server";
import {
  leadRecordListSchema,
  type LeadRecord,
} from "@/lib/validation/lead-record";

export default async function AdminPage() {
  const supabase = await createClient();

  const {
    data: claimsData,
    error: claimsError,
  } = await supabase.auth.getClaims();

  if (claimsError || !claimsData?.claims?.sub) {
    redirect("/admin/login");
  }

  const { data: rawLeads, error: leadsError } =
    await supabase
      .from("leads")
      .select(
        [
          "id",
          "name",
          "email",
          "budget_range",
          "message",
          "status",
          "created_at",
          "updated_at",
        ].join(","),
      )
      .order("created_at", {
        ascending: false,
      });

  let leadsLoadFailed = false;
  let leads: LeadRecord[] = [];

  if (leadsError) {
    leadsLoadFailed = true;

    console.error("Failed to load admin leads.", {
      code: leadsError.code,
      message: leadsError.message,
    });
  } else {
    const validationResult =
      leadRecordListSchema.safeParse(
        rawLeads ?? [],
      );

    if (!validationResult.success) {
      leadsLoadFailed = true;

      console.error(
        "Lead records did not match the expected schema.",
        {
          issueCount:
            validationResult.error.issues.length,
        },
      );
    } else {
      leads = validationResult.data;
    }
  }

  const adminEmail =
    typeof claimsData.claims.email === "string"
      ? claimsData.claims.email
      : "Authorized administrator";

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#0b162a] text-[#f8fafc]">
      {/* Ambient dashboard background */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0"
      >
        <div className="absolute -left-40 -top-40 size-[34rem] rounded-full bg-[#83828a]/10 blur-[130px]" />

        <div className="absolute -right-48 top-[20%] size-[38rem] rounded-full bg-[#4a4959]/20 blur-[150px]" />

        <div className="absolute bottom-[-18rem] left-1/2 size-[42rem] -translate-x-1/2 rounded-full bg-[#bcbcbc]/6 blur-[160px]" />

        <div className="absolute inset-0 bg-[linear-gradient(rgba(188,188,188,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(188,188,188,0.025)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:linear-gradient(to_bottom,black,transparent_92%)]" />
      </div>

      {/* Dashboard navigation */}
      <header className="sticky top-0 z-50 border-b border-[#bcbcbc]/10 bg-[#0b162a]/88 backdrop-blur-xl">
        <div className="mx-auto flex min-h-20 max-w-[90rem] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
          <Link
            href="/admin"
            aria-label="LeadDesk dashboard home"
            className="group inline-flex min-w-0 items-center gap-3 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#bcbcbc]"
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-[#bcbcbc]/25 bg-[#2a2d40]/85 text-sm font-black text-[#f8fafc] shadow-[0_12px_28px_rgba(0,0,0,0.25)] transition group-hover:-translate-y-0.5 group-hover:border-[#bcbcbc]/50 group-hover:bg-[#4a4959]/70">
              L
            </span>

            <span className="min-w-0">
              <span className="block truncate text-sm font-extrabold tracking-tight text-[#f8fafc] sm:text-base">
                LeadDesk Mini
              </span>

              <span className="mt-0.5 hidden text-[11px] font-semibold uppercase tracking-[0.12em] text-[#83828a] sm:block">
                Admin workspace
              </span>
            </span>
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden items-center gap-3 rounded-xl border border-[#bcbcbc]/12 bg-[#2a2d40]/45 px-3 py-2 lg:flex">
              <span
                aria-hidden="true"
                className="relative flex size-2"
              >
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-300 opacity-30" />

                <span className="relative inline-flex size-2 rounded-full bg-emerald-300" />
              </span>

              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#83828a]">
                  Signed in
                </p>

                <p className="max-w-52 truncate text-xs font-semibold text-[#d7d7d9]">
                  {adminEmail}
                </p>
              </div>
            </div>

            <Link
              href="/"
              className="group hidden min-h-10 items-center justify-center rounded-xl border border-[#bcbcbc]/16 bg-[#2a2d40]/55 px-4 py-2 text-sm font-bold text-[#bcbcbc] transition hover:-translate-y-0.5 hover:border-[#bcbcbc]/40 hover:bg-[#4a4959]/55 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#bcbcbc] sm:inline-flex"
            >
              View website

              <span
                aria-hidden="true"
                className="ml-2 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                ↗
              </span>
            </Link>

            <LogoutButton />
          </div>
        </div>

        <div className="h-px bg-gradient-to-r from-transparent via-[#bcbcbc]/20 to-transparent" />
      </header>

      <div className="relative mx-auto max-w-[90rem] px-5 py-7 sm:px-8 sm:py-9 lg:px-10 lg:py-10">
        {/* Mobile session information */}
        <div className="mb-5 flex items-center gap-2 rounded-xl border border-[#bcbcbc]/10 bg-[#2a2d40]/35 px-3 py-2.5 lg:hidden">
          <span
            aria-hidden="true"
            className="size-2 shrink-0 rounded-full bg-emerald-300"
          />

          <p className="min-w-0 truncate text-xs font-medium text-[#83828a]">
            Signed in as{" "}
            <span className="font-semibold text-[#d7d7d9]">
              {adminEmail}
            </span>
          </p>
        </div>

        {leadsLoadFailed ? (
          <section
            role="alert"
            className="glass-surface fade-up relative overflow-hidden rounded-[2rem] p-6 sm:p-9"
          >
            <div
              aria-hidden="true"
              className="absolute -right-20 -top-20 size-56 rounded-full bg-red-400/10 blur-3xl"
            />

            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-red-300/60 to-transparent"
            />

            <div className="relative max-w-2xl">
              <div className="flex items-start gap-4">
                <span
                  aria-hidden="true"
                  className="grid size-12 shrink-0 place-items-center rounded-2xl border border-red-400/25 bg-red-400/10 text-lg font-black text-red-200"
                >
                  !
                </span>

                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-red-300">
                    Lead data unavailable
                  </p>

                  <h1 className="silver-text mt-3 text-3xl font-extrabold tracking-[-0.035em] sm:text-4xl">
                    We could not load the dashboard.
                  </h1>

                  <p className="mt-4 max-w-xl text-sm leading-6 text-[#bcbcbc] sm:text-base sm:leading-7">
                    Your admin session is valid, but the
                    lead records could not be retrieved.
                    Refresh the page and try again.
                  </p>
                </div>
              </div>

              <div className="soft-divider my-7" />

              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/admin"
                  className="hover-lift inline-flex min-h-11 items-center justify-center rounded-xl bg-[#bcbcbc] px-5 py-2.5 text-sm font-extrabold text-[#0b162a] transition hover:bg-[#d7d7d9] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#bcbcbc]"
                >
                  Refresh dashboard
                </Link>

                <Link
                  href="/"
                  className="inline-flex min-h-11 items-center justify-center rounded-xl border border-[#bcbcbc]/20 bg-[#2a2d40]/55 px-5 py-2.5 text-sm font-bold text-[#bcbcbc] transition hover:border-[#bcbcbc]/45 hover:bg-[#4a4959]/55 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#bcbcbc]"
                >
                  Return to website
                </Link>
              </div>
            </div>
          </section>
        ) : (
          <LeadDashboard leads={leads} />
        )}
      </div>

      <footer className="relative border-t border-[#bcbcbc]/10">
        <div className="mx-auto flex max-w-[90rem] flex-col gap-2 px-5 py-5 text-xs text-[#83828a] sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
          <p>LeadDesk Mini · Secure administration</p>

          <p>NorthPeak Digital · Fictional business demonstration</p>
        </div>
      </footer>
    </main>
  );
}