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
    <main className="min-h-screen bg-slate-100">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-5 px-5 sm:px-8 lg:px-10">
          <div>
            <p className="text-sm font-extrabold text-slate-950">
              LeadDesk Mini
            </p>

            <p className="mt-1 hidden text-xs text-slate-500 sm:block">
              Signed in as {adminEmail}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="hidden min-h-10 items-center justify-center rounded-xl px-3 text-sm font-bold text-slate-600 transition hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:inline-flex"
            >
              View website
            </Link>

            <LogoutButton />
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-10 lg:px-10">
        {leadsLoadFailed ? (
          <section
            role="alert"
            className="rounded-3xl border border-red-200 bg-white p-7 shadow-sm sm:p-9"
          >
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-red-700">
              Lead data unavailable
            </p>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950">
              We could not load the dashboard.
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-6 text-slate-600">
              Your session is valid, but the lead
              records could not be retrieved. Refresh
              the page and try again.
            </p>
          </section>
        ) : (
          <LeadDashboard leads={leads} />
        )}
      </div>
    </main>
  );
}