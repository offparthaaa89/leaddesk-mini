import { redirect } from "next/navigation";

import { LogoutButton } from "@/components/admin/logout-button";
import { createClient } from "@/lib/supabase/server";

export default async function AdminPage() {
  const supabase = await createClient();

  const {
    data: claimsData,
    error: claimsError,
  } = await supabase.auth.getClaims();

  if (claimsError || !claimsData?.claims?.sub) {
    redirect("/admin/login");
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <main className="min-h-screen bg-slate-100">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-5 px-5 sm:px-8 lg:px-10">
          <div>
            <p className="text-sm font-extrabold text-slate-950">
              LeadDesk Mini
            </p>

            <p className="mt-1 text-xs text-slate-500">
              Authenticated administration
            </p>
          </div>

          <LogoutButton />
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10">
        <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-blue-700">
            Secure session verified
          </p>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950">
            Admin dashboard
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
            You are signed in as{" "}
            <span className="font-bold text-slate-900">
              {user?.email ?? "the authorized administrator"}
            </span>
            .
          </p>

          <div className="mt-8 rounded-2xl border border-blue-200 bg-blue-50 p-5">
            <p className="font-bold text-blue-950">
              Authentication is working.
            </p>

            <p className="mt-2 text-sm leading-6 text-blue-900">
              Stage 9 will replace this checkpoint with the searchable
              lead-management dashboard.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}