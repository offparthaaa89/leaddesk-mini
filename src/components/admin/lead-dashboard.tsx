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
  }
> = {
  new: {
    label: "New",
    badgeClassName:
      "border-blue-200 bg-blue-50 text-blue-800",
  },
  contacted: {
    label: "Contacted",
    badgeClassName:
      "border-amber-200 bg-amber-50 text-amber-800",
  },
  closed: {
    label: "Closed",
    badgeClassName:
      "border-emerald-200 bg-emerald-50 text-emerald-800",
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
      className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-bold ${presentation.badgeClassName}`}
    >
      {presentation.label}
    </span>
  );
}

export function LeadDashboard({
  leads: initialLeads,
}: LeadDashboardProps) {
  const [leads, setLeads] = useState(initialLeads);
  const [searchQuery, setSearchQuery] = useState("");

  const handleLeadUpdated = useCallback(
    (updatedLead: LeadStatusUpdateRecord) => {
      setLeads((currentLeads) =>
        currentLeads.map((lead) =>
          lead.id === updatedLead.id
            ? {
                ...lead,
                status: updatedLead.status,
                updated_at: updatedLead.updated_at,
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
        (lead) => lead.status === "contacted",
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
      supportingText: "All submitted enquiries",
    },
    {
      label: "New",
      value: statusCounts.new,
      supportingText: "Awaiting first follow-up",
    },
    {
      label: "Contacted",
      value: statusCounts.contacted,
      supportingText: "Conversation started",
    },
    {
      label: "Closed",
      value: statusCounts.closed,
      supportingText: "Workflow completed",
    },
  ];

  return (
    <section
      aria-labelledby="lead-dashboard-title"
      className="space-y-6"
    >
      <div>
        <p className="text-sm font-bold uppercase tracking-[0.14em] text-blue-700">
          Lead management
        </p>

        <h1
          id="lead-dashboard-title"
          className="mt-3 text-3xl font-extrabold tracking-[-0.035em] text-slate-950 sm:text-4xl"
        >
          Customer enquiries
        </h1>

        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
          Review incoming project requests, find relevant
          customer context, and keep follow-up work
          organised.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summaryItems.map((item) => (
          <article
            key={item.label}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <p className="text-sm font-semibold text-slate-600">
              {item.label}
            </p>

            <p className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950">
              {item.value}
            </p>

            <p className="mt-2 text-xs leading-5 text-slate-500">
              {item.supportingText}
            </p>
          </article>
        ))}
      </div>

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 p-5 sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-950">
                Lead records
              </h2>

              <p
                className="mt-1 text-sm text-slate-500"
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
              <div className="flex w-full gap-2 lg:max-w-md">
                <div className="relative flex-1">
                  <label
                    htmlFor="lead-search"
                    className="sr-only"
                  >
                    Search leads
                  </label>

                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  >
                    ⌕
                  </span>

                  <input
                    id="lead-search"
                    type="search"
                    value={searchQuery}
                    onChange={(event) => {
                      setSearchQuery(event.target.value);
                    }}
                    placeholder="Search name, email, message or budget"
                    aria-controls="lead-results"
                    className="min-h-11 w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-950 outline-none transition placeholder:text-slate-400 hover:border-slate-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-100"
                  />
                </div>

                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                    }}
                    className="min-h-11 rounded-xl border border-slate-300 bg-white px-4 text-sm font-bold text-slate-700 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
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
            <div className="px-6 py-16 text-center">
              <div
                aria-hidden="true"
                className="mx-auto grid size-14 place-items-center rounded-2xl bg-blue-50 text-2xl text-blue-700"
              >
                ↙
              </div>

              <h3 className="mt-5 text-lg font-bold text-slate-950">
                No leads have arrived yet
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">
                New public form submissions will appear
                here automatically after they are stored
                successfully.
              </p>
            </div>
          ) : filteredLeads.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <div
                aria-hidden="true"
                className="mx-auto grid size-14 place-items-center rounded-2xl bg-slate-100 text-2xl text-slate-500"
              >
                ⌕
              </div>

              <h3 className="mt-5 text-lg font-bold text-slate-950">
                No matching leads
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">
                Try a different name, email, phrase, or
                budget range.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                }}
                className="mt-5 min-h-10 rounded-xl bg-slate-950 px-4 py-2 text-sm font-bold text-white transition hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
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

                  <thead className="bg-slate-50">
                    <tr className="border-b border-slate-200 text-left">
                      <th
                        scope="col"
                        className="w-[19%] px-5 py-4 text-xs font-bold uppercase tracking-[0.1em] text-slate-500"
                      >
                        Lead
                      </th>

                      <th
                        scope="col"
                        className="w-[14%] px-5 py-4 text-xs font-bold uppercase tracking-[0.1em] text-slate-500"
                      >
                        Budget
                      </th>

                      <th
                        scope="col"
                        className="w-[28%] px-5 py-4 text-xs font-bold uppercase tracking-[0.1em] text-slate-500"
                      >
                        Message
                      </th>

                      <th
                        scope="col"
                        className="w-[14%] px-5 py-4 text-xs font-bold uppercase tracking-[0.1em] text-slate-500"
                      >
                        Submitted
                      </th>

                      <th
                        scope="col"
                        className="w-[11%] px-5 py-4 text-xs font-bold uppercase tracking-[0.1em] text-slate-500"
                      >
                        Status
                      </th>

                      <th
                        scope="col"
                        className="w-[14%] px-5 py-4 text-xs font-bold uppercase tracking-[0.1em] text-slate-500"
                      >
                        Update
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredLeads.map((lead) => (
                      <tr
                        key={lead.id}
                        className="border-b border-slate-100 align-top last:border-b-0 hover:bg-slate-50/70"
                      >
                        <td className="px-5 py-5">
                          <p className="font-bold text-slate-950">
                            {lead.name}
                          </p>

                          <a
                            href={`mailto:${lead.email}`}
                            className="mt-1 block break-all text-sm text-blue-700 underline decoration-blue-200 underline-offset-4 hover:text-blue-900"
                          >
                            {lead.email}
                          </a>
                        </td>

                        <td className="px-5 py-5 text-sm font-semibold text-slate-700">
                          {lead.budget_range}
                        </td>

                        <td className="px-5 py-5">
                          <p
                            className="line-clamp-3 break-words text-sm leading-6 text-slate-600"
                            title={lead.message}
                          >
                            {lead.message}
                          </p>
                        </td>

                        <td className="px-5 py-5 text-sm leading-6 text-slate-600">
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
                            onUpdated={handleLeadUpdated}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="divide-y divide-slate-200 lg:hidden">
                {filteredLeads.map((lead) => (
                  <article
                    key={lead.id}
                    className="p-5 sm:p-6"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <h3 className="font-bold text-slate-950">
                          {lead.name}
                        </h3>

                        <a
                          href={`mailto:${lead.email}`}
                          className="mt-1 block break-all text-sm text-blue-700 underline decoration-blue-200 underline-offset-4"
                        >
                          {lead.email}
                        </a>
                      </div>

                      <StatusBadge
                        status={lead.status}
                      />
                    </div>

                    <dl className="mt-5 grid gap-4 sm:grid-cols-2">
                      <div>
                        <dt className="text-xs font-bold uppercase tracking-[0.1em] text-slate-500">
                          Budget
                        </dt>

                        <dd className="mt-1 text-sm font-semibold text-slate-800">
                          {lead.budget_range}
                        </dd>
                      </div>

                      <div>
                        <dt className="text-xs font-bold uppercase tracking-[0.1em] text-slate-500">
                          Submitted
                        </dt>

                        <dd className="mt-1 text-sm text-slate-700">
                          {formatDate(
                            lead.created_at,
                          )}
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-5">
                      <p className="text-xs font-bold uppercase tracking-[0.1em] text-slate-500">
                        Message
                      </p>

                      <p className="mt-2 break-words text-sm leading-6 text-slate-700">
                        {lead.message}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-slate-200 pt-5">
                      <p className="mb-2 text-xs font-bold uppercase tracking-[0.1em] text-slate-500">
                        Update status
                      </p>

                      <LeadStatusControl
                        lead={lead}
                        onUpdated={handleLeadUpdated}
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