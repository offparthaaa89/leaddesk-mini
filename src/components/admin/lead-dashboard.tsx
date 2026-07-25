"use client";

import {
  useCallback,
  useMemo,
  useState,
} from "react";

import { LeadStatusControl } from "@/components/admin/lead-status-control";
import type {
  LeadRecord,
  LeadStatus,
} from "@/lib/validation/lead-record";
import type { LeadStatusUpdateRecord } from "@/lib/validation/lead-status-update";

type LeadDashboardProps = {
  leads: LeadRecord[];
};

const statusPresentation: Record<
  LeadStatus,
  {
    label: string;
    badgeClassName: string;
    dotClassName: string;
  }
> = {
  new: {
    label: "New",
    badgeClassName:
      "border-sky-300/25 bg-sky-300/10 text-sky-200",
    dotClassName: "bg-sky-300",
  },
  contacted: {
    label: "Contacted",
    badgeClassName:
      "border-amber-300/25 bg-amber-300/10 text-amber-200",
    dotClassName: "bg-amber-300",
  },
  closed: {
    label: "Closed",
    badgeClassName:
      "border-emerald-300/25 bg-emerald-300/10 text-emerald-200",
    dotClassName: "bg-emerald-300",
  },
};

const dateFormatter = new Intl.DateTimeFormat(
  "en-US",
  {
    dateStyle: "medium",
    timeStyle: "short",
  },
);

function formatDate(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Unknown date";
  }

  return dateFormatter.format(date);
}

function StatusBadge({
  status,
}: {
  status: LeadStatus;
}) {
  const presentation = statusPresentation[status];

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-2.5 py-1 text-xs font-extrabold ${presentation.badgeClassName}`}
    >
      <span
        aria-hidden="true"
        className={`size-1.5 rounded-full ${presentation.dotClassName}`}
      />

      {presentation.label}
    </span>
  );
}

function SearchIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className="size-4"
    >
      <circle
        cx="11"
        cy="11"
        r="6.5"
        stroke="currentColor"
        strokeWidth="1.8"
      />

      <path
        d="m16 16 4 4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function LeadDashboard({
  leads: initialLeads,
}: LeadDashboardProps) {
  const [leads, setLeads] =
    useState(initialLeads);

  const [searchQuery, setSearchQuery] =
    useState("");

  const handleLeadUpdated = useCallback(
    (
      updatedLead: LeadStatusUpdateRecord,
    ) => {
      setLeads((currentLeads) =>
        currentLeads.map((lead) =>
          lead.id === updatedLead.id
            ? {
                ...lead,
                status: updatedLead.status,
                updated_at:
                  updatedLead.updated_at,
              }
            : lead,
        ),
      );
    },
    [],
  );

  const normalizedSearchQuery = searchQuery
    .trim()
    .toLowerCase();

  const filteredLeads = useMemo(() => {
    if (!normalizedSearchQuery) {
      return leads;
    }

    return leads.filter((lead) => {
      const searchableContent = [
        lead.name,
        lead.email,
        lead.message,
        lead.budget_range,
        lead.status,
      ]
        .join(" ")
        .toLowerCase();

      return searchableContent.includes(
        normalizedSearchQuery,
      );
    });
  }, [leads, normalizedSearchQuery]);

  const statusCounts = useMemo(
    () => ({
      new: leads.filter(
        (lead) => lead.status === "new",
      ).length,
      contacted: leads.filter(
        (lead) =>
          lead.status === "contacted",
      ).length,
      closed: leads.filter(
        (lead) => lead.status === "closed",
      ).length,
    }),
    [leads],
  );

  const summaryItems = [
    {
      label: "Total leads",
      value: leads.length,
      supportingText:
        "All submitted enquiries",
      icon: "◎",
      accentClassName:
        "from-[#bcbcbc]/25 to-transparent",
      iconClassName:
        "border-[#bcbcbc]/20 bg-[#bcbcbc]/10 text-[#d7d7d9]",
      progressClassName: "bg-[#bcbcbc]",
    },
    {
      label: "New",
      value: statusCounts.new,
      supportingText:
        "Awaiting first follow-up",
      icon: "✦",
      accentClassName:
        "from-sky-300/20 to-transparent",
      iconClassName:
        "border-sky-300/20 bg-sky-300/10 text-sky-200",
      progressClassName: "bg-sky-300",
    },
    {
      label: "Contacted",
      value: statusCounts.contacted,
      supportingText:
        "Conversation started",
      icon: "↗",
      accentClassName:
        "from-amber-300/20 to-transparent",
      iconClassName:
        "border-amber-300/20 bg-amber-300/10 text-amber-200",
      progressClassName: "bg-amber-300",
    },
    {
      label: "Closed",
      value: statusCounts.closed,
      supportingText:
        "Workflow completed",
      icon: "✓",
      accentClassName:
        "from-emerald-300/20 to-transparent",
      iconClassName:
        "border-emerald-300/20 bg-emerald-300/10 text-emerald-200",
      progressClassName: "bg-emerald-300",
    },
  ];

  return (
    <section
      aria-labelledby="lead-dashboard-title"
      className="space-y-6"
    >
      <div className="fade-up flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#bcbcbc]/15 bg-[#2a2d40]/45 px-3 py-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[#bcbcbc]">
            <span
              aria-hidden="true"
              className="relative flex size-2"
            >
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-300 opacity-25" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-300" />
            </span>

            Protected lead workspace
          </div>

          <h1
            id="lead-dashboard-title"
            className="silver-text mt-4 text-3xl font-extrabold tracking-[-0.04em] sm:text-4xl lg:text-5xl"
          >
            Customer enquiries
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-6 text-[#bcbcbc] sm:text-base sm:leading-7">
            Review project requests, find customer
            context quickly, and keep every
            follow-up stage clearly organised.
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-2xl border border-[#bcbcbc]/12 bg-[#2a2d40]/40 px-4 py-3">
          <span
            aria-hidden="true"
            className="grid size-9 place-items-center rounded-xl border border-[#bcbcbc]/15 bg-[#131c31]/80 text-[#d7d7d9]"
          >
            ⌁
          </span>

          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#83828a]">
              Data source
            </p>

            <p className="mt-0.5 text-xs font-bold text-[#d7d7d9]">
              Secured Supabase records
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summaryItems.map((item) => {
          const percentage =
            item.label === "Total leads"
              ? leads.length > 0
                ? 100
                : 0
              : leads.length > 0
                ? Math.round(
                    (item.value /
                      leads.length) *
                      100,
                  )
                : 0;

          return (
            <article
              key={item.label}
              className="premium-card group relative overflow-hidden rounded-2xl p-5"
            >
              <div
                aria-hidden="true"
                className={`absolute inset-x-0 top-0 h-20 bg-gradient-to-b ${item.accentClassName}`}
              />

              <div className="relative">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-[#bcbcbc]">
                      {item.label}
                    </p>

                    <p className="mt-3 text-3xl font-extrabold tracking-tight text-[#f8fafc]">
                      {item.value}
                    </p>
                  </div>

                  <span
                    aria-hidden="true"
                    className={`grid size-10 place-items-center rounded-xl border text-sm font-black transition duration-200 group-hover:-translate-y-0.5 ${item.iconClassName}`}
                  >
                    {item.icon}
                  </span>
                </div>

                <p className="mt-2 text-xs leading-5 text-[#83828a]">
                  {item.supportingText}
                </p>

                <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-[#0b162a]/70">
                  <div
                    aria-hidden="true"
                    className={`h-full rounded-full transition-[width] duration-500 ${item.progressClassName}`}
                    style={{
                      width: `${percentage}%`,
                    }}
                  />
                </div>

                <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.1em] text-[#83828a]">
                  {percentage}% of current records
                </p>
              </div>
            </article>
          );
        })}
      </div>

      <div className="glass-surface overflow-hidden rounded-[2rem]">
        <div className="border-b border-[#bcbcbc]/10 p-5 sm:p-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#83828a]">
                Enquiry database
              </p>

              <h2 className="mt-2 text-xl font-extrabold tracking-tight text-[#f8fafc]">
                Lead records
              </h2>

              <p
                className="mt-2 text-sm text-[#83828a]"
                aria-live="polite"
              >
                {normalizedSearchQuery
                  ? `${filteredLeads.length} of ${leads.length} leads match your search.`
                  : `${leads.length} ${
                      leads.length === 1
                        ? "lead"
                        : "leads"
                    } available.`}
              </p>
            </div>

            {leads.length > 0 && (
              <div className="flex w-full flex-col gap-2 sm:flex-row lg:max-w-xl">
                <div className="relative flex-1">
                  <label
                    htmlFor="lead-search"
                    className="sr-only"
                  >
                    Search leads
                  </label>

                  <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#83828a]">
                    <SearchIcon />
                  </span>

                  <input
                    id="lead-search"
                    type="search"
                    value={searchQuery}
                    onChange={(event) => {
                      setSearchQuery(
                        event.target.value,
                      );
                    }}
                    placeholder="Search name, email, message, budget or status"
                    aria-controls="lead-results"
                    className="min-h-11 w-full rounded-xl border border-[#4a4959]/80 bg-[#131c31]/85 py-2.5 pl-11 pr-4 text-sm text-[#f8fafc] outline-none transition placeholder:text-[#83828a] hover:border-[#83828a]/70 focus:border-[#bcbcbc] focus:ring-4 focus:ring-[#bcbcbc]/10"
                  />
                </div>

                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                    }}
                    className="min-h-11 rounded-xl border border-[#bcbcbc]/18 bg-[#2a2d40]/65 px-4 text-sm font-extrabold text-[#bcbcbc] transition hover:-translate-y-0.5 hover:border-[#bcbcbc]/40 hover:bg-[#4a4959]/55 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#bcbcbc]"
                  >
                    Clear
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        <div id="lead-results">
          {leads.length === 0 ? (
            <div className="px-6 py-16 text-center sm:py-20">
              <div className="mx-auto grid size-16 place-items-center rounded-2xl border border-[#bcbcbc]/15 bg-[#2a2d40]/65 text-2xl text-[#d7d7d9] shadow-[0_16px_40px_rgba(0,0,0,0.2)]">
                <span aria-hidden="true">
                  ↙
                </span>
              </div>

              <h3 className="silver-text mt-6 text-xl font-extrabold">
                No leads have arrived yet
              </h3>

              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#83828a]">
                New public form submissions will
                appear here automatically after they
                are stored successfully.
              </p>
            </div>
          ) : filteredLeads.length === 0 ? (
            <div className="px-6 py-16 text-center sm:py-20">
              <div className="mx-auto grid size-16 place-items-center rounded-2xl border border-[#bcbcbc]/15 bg-[#2a2d40]/65 text-[#d7d7d9] shadow-[0_16px_40px_rgba(0,0,0,0.2)]">
                <SearchIcon />
              </div>

              <h3 className="silver-text mt-6 text-xl font-extrabold">
                No matching leads
              </h3>

              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#83828a]">
                Try a different customer name, email,
                phrase, budget range, or workflow
                status.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                }}
                className="hover-lift mt-6 min-h-11 rounded-xl bg-[#bcbcbc] px-5 py-2.5 text-sm font-extrabold text-[#0b162a] transition hover:bg-[#d7d7d9] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#bcbcbc]"
              >
                Clear search
              </button>
            </div>
          ) : (
            <>
              <div className="hidden overflow-x-auto lg:block">
                <table className="w-full table-fixed border-collapse">
                  <caption className="sr-only">
                    Submitted LeadDesk Mini customer
                    enquiries
                  </caption>

                  <thead className="bg-[#131c31]/75">
                    <tr className="border-b border-[#bcbcbc]/10 text-left">
                      <th
                        scope="col"
                        className="w-[19%] px-5 py-4 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#83828a]"
                      >
                        Lead
                      </th>

                      <th
                        scope="col"
                        className="w-[14%] px-5 py-4 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#83828a]"
                      >
                        Budget
                      </th>

                      <th
                        scope="col"
                        className="w-[28%] px-5 py-4 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#83828a]"
                      >
                        Message
                      </th>

                      <th
                        scope="col"
                        className="w-[14%] px-5 py-4 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#83828a]"
                      >
                        Submitted
                      </th>

                      <th
                        scope="col"
                        className="w-[11%] px-5 py-4 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#83828a]"
                      >
                        Status
                      </th>

                      <th
                        scope="col"
                        className="w-[14%] px-5 py-4 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#83828a]"
                      >
                        Update
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredLeads.map((lead) => (
                      <tr
                        key={lead.id}
                        className="border-b border-[#bcbcbc]/8 align-top transition last:border-b-0 hover:bg-[#2a2d40]/35"
                      >
                        <td className="px-5 py-5">
                          <p className="font-extrabold text-[#f8fafc]">
                            {lead.name}
                          </p>

                          <a
                            href={`mailto:${lead.email}`}
                            className="mt-1 block break-all text-sm font-medium text-[#bcbcbc] underline decoration-[#4a4959] underline-offset-4 transition hover:text-white"
                          >
                            {lead.email}
                          </a>
                        </td>

                        <td className="px-5 py-5 text-sm font-semibold leading-6 text-[#d7d7d9]">
                          {lead.budget_range}
                        </td>

                        <td className="px-5 py-5">
                          <p
                            className="line-clamp-3 break-words text-sm leading-6 text-[#bcbcbc]"
                            title={lead.message}
                          >
                            {lead.message}
                          </p>
                        </td>

                        <td className="px-5 py-5 text-sm leading-6 text-[#83828a]">
                          {formatDate(
                            lead.created_at,
                          )}
                        </td>

                        <td className="px-5 py-5">
                          <StatusBadge
                            status={lead.status}
                          />
                        </td>

                        <td className="px-5 py-5">
                          <LeadStatusControl
                            lead={lead}
                            onUpdated={
                              handleLeadUpdated
                            }
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="grid gap-4 p-4 lg:hidden sm:p-5">
                {filteredLeads.map((lead) => (
                  <article
                    key={lead.id}
                    className="premium-card relative overflow-hidden rounded-2xl p-5 sm:p-6"
                  >
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#bcbcbc]/35 to-transparent"
                    />

                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <h3 className="truncate font-extrabold text-[#f8fafc]">
                          {lead.name}
                        </h3>

                        <a
                          href={`mailto:${lead.email}`}
                          className="mt-1 block break-all text-sm font-medium text-[#bcbcbc] underline decoration-[#4a4959] underline-offset-4 transition hover:text-white"
                        >
                          {lead.email}
                        </a>
                      </div>

                      <StatusBadge
                        status={lead.status}
                      />
                    </div>

                    <dl className="mt-5 grid gap-4 sm:grid-cols-2">
                      <div className="rounded-xl border border-[#bcbcbc]/10 bg-[#131c31]/55 p-3">
                        <dt className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#83828a]">
                          Budget
                        </dt>

                        <dd className="mt-1 text-sm font-bold text-[#d7d7d9]">
                          {lead.budget_range}
                        </dd>
                      </div>

                      <div className="rounded-xl border border-[#bcbcbc]/10 bg-[#131c31]/55 p-3">
                        <dt className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#83828a]">
                          Submitted
                        </dt>

                        <dd className="mt-1 text-sm leading-5 text-[#bcbcbc]">
                          {formatDate(
                            lead.created_at,
                          )}
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-5">
                      <p className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#83828a]">
                        Message
                      </p>

                      <p className="mt-2 break-words text-sm leading-6 text-[#bcbcbc]">
                        {lead.message}
                      </p>
                    </div>

                    <div className="soft-divider my-5" />

                    <div>
                      <p className="mb-2 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#83828a]">
                        Update status
                      </p>

                      <LeadStatusControl
                        lead={lead}
                        onUpdated={
                          handleLeadUpdated
                        }
                      />
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
