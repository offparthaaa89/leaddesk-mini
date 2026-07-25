import Link from "next/link";
import { redirect } from "next/navigation";

import { AdminLoginForm } from "@/components/admin/admin-login-form";
import { createClient } from "@/lib/supabase/server";

export default async function AdminLoginPage() {
  const supabase = await createClient();

  const { data } = await supabase.auth.getClaims();

  if (data?.claims?.sub) {
    redirect("/admin");
  }

  return (
    <main className="min-h-screen bg-[#07111f] px-5 py-10 sm:px-8">
      <div className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-6xl items-center gap-12 lg:grid-cols-[1fr_0.8fr]">
        <section className="max-w-xl text-white">
          <Link
            href="/"
            className="inline-flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400"
          >
            <span className="grid size-10 place-items-center rounded-xl bg-blue-500 text-sm font-black">
              N
            </span>

            <span className="font-extrabold">
              NorthPeak Digital
            </span>
          </Link>

          <p className="mt-12 text-sm font-bold uppercase tracking-[0.16em] text-blue-300">
            LeadDesk administration
          </p>

          <h1 className="mt-4 text-4xl font-extrabold tracking-[-0.04em] sm:text-5xl">
            Manage every enquiry from one protected workspace.
          </h1>

          <p className="mt-6 max-w-lg text-base leading-7 text-slate-300">
            Review incoming leads, search customer context, and move
            opportunities through a clear follow-up workflow.
          </p>

          <div className="mt-9 grid gap-4 sm:grid-cols-3">
            {[
              "Private lead data",
              "Persistent sessions",
              "Secure status updates",
            ].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm font-semibold text-slate-200"
              >
                {item}
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl shadow-black/30 sm:p-8">
          <p className="text-sm font-bold text-blue-700">
            Admin access
          </p>

          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950">
            Welcome back
          </h2>

          <p className="mt-3 text-sm leading-6 text-slate-600">
            Enter the dedicated demo administrator credentials to
            continue.
          </p>

          <AdminLoginForm />

          <Link
            href="/"
            className="mt-6 block text-center text-sm font-semibold text-slate-600 underline decoration-slate-300 underline-offset-4 hover:text-blue-700"
          >
            Return to public website
          </Link>
        </section>
      </div>
    </main>
  );
}