"use client";

import {
  useId,
  useState,
  type ChangeEvent,
} from "react";

import type { LeadRecord } from "@/lib/validation/lead-record";
import { leadStatusSchema } from "@/lib/validation/lead-record";
import {
  leadStatusUpdateSuccessSchema,
  type LeadStatusUpdateRecord,
} from "@/lib/validation/lead-status-update";

type LeadStatusControlProps = {
  lead: Pick<
    LeadRecord,
    "id" | "name" | "status"
  >;

  onUpdated: (
    updatedLead: LeadStatusUpdateRecord,
  ) => void;
};

type StatusFeedback =
  | {
      type: "success" | "error";
      message: string;
    }
  | null;

const statusStyles = {
  new: {
    select:
      "border-sky-300/25 bg-sky-300/10 text-sky-100 hover:border-sky-300/45 focus:border-sky-300 focus:ring-sky-300/10",
    dot: "bg-sky-300",
  },
  contacted: {
    select:
      "border-amber-300/25 bg-amber-300/10 text-amber-100 hover:border-amber-300/45 focus:border-amber-300 focus:ring-amber-300/10",
    dot: "bg-amber-300",
  },
  closed: {
    select:
      "border-emerald-300/25 bg-emerald-300/10 text-emerald-100 hover:border-emerald-300/45 focus:border-emerald-300 focus:ring-emerald-300/10",
    dot: "bg-emerald-300",
  },
} as const;

function getServerErrorMessage(
  responseBody: unknown,
) {
  if (
    typeof responseBody === "object" &&
    responseBody !== null &&
    "message" in responseBody
  ) {
    const message = responseBody.message;

    if (
      typeof message === "string" &&
      message.trim()
    ) {
      return message;
    }
  }

  return "The update request was rejected.";
}

export function LeadStatusControl({
  lead,
  onUpdated,
}: LeadStatusControlProps) {
  const feedbackId = useId();

  const [selectedStatus, setSelectedStatus] =
    useState(lead.status);

  const [isUpdating, setIsUpdating] =
    useState(false);

  const [feedback, setFeedback] =
    useState<StatusFeedback>(null);

  async function handleStatusChange(
    event: ChangeEvent<HTMLSelectElement>,
  ) {
    if (isUpdating) {
      return;
    }

    const statusValidationResult =
      leadStatusSchema.safeParse(
        event.target.value,
      );

    if (!statusValidationResult.success) {
      return;
    }

    const nextStatus =
      statusValidationResult.data;

    if (nextStatus === selectedStatus) {
      return;
    }

    /*
     * Store the last confirmed UI value so it can be
     * restored if the request fails.
     */
    const previousStatus = selectedStatus;

    setSelectedStatus(nextStatus);
    setFeedback(null);
    setIsUpdating(true);

    try {
      const response = await fetch(
        `/api/admin/leads/${encodeURIComponent(
          lead.id,
        )}/status`,
        {
          method: "PATCH",
          credentials: "same-origin",
          cache: "no-store",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            status: nextStatus,
          }),
        },
      );

      let responseBody: unknown;

      try {
        responseBody = await response.json();
      } catch {
        throw new Error(
          "The server returned an invalid response.",
        );
      }

      if (!response.ok) {
        throw new Error(
          getServerErrorMessage(responseBody),
        );
      }

      const responseValidationResult =
        leadStatusUpdateSuccessSchema.safeParse(
          responseBody,
        );

      if (!responseValidationResult.success) {
        console.error(
          "Invalid status-update response.",
          responseValidationResult.error.issues,
        );

        throw new Error(
          "The server response could not be verified.",
        );
      }

      const updatedLead =
        responseValidationResult.data.lead;

      onUpdated(updatedLead);
      setSelectedStatus(updatedLead.status);

      setFeedback({
        type: "success",
        message: "Status saved.",
      });
    } catch (error) {
      setSelectedStatus(previousStatus);

      const errorMessage =
        error instanceof Error &&
        error.message.trim()
          ? error.message
          : "Status could not be updated.";

      setFeedback({
        type: "error",
        message: `${errorMessage} The previous value was restored.`,
      });
    } finally {
      setIsUpdating(false);
    }
  }

  const presentation =
    statusStyles[selectedStatus];

  return (
    <div className="min-w-40">
      <label
        htmlFor={`status-${lead.id}`}
        className="sr-only"
      >
        Update status for {lead.name}
      </label>

      <div className="relative">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-3 top-1/2 z-10 -translate-y-1/2"
        >
          {isUpdating ? (
            <span className="block size-3.5 animate-spin rounded-full border-2 border-[#bcbcbc]/25 border-t-[#d7d7d9]" />
          ) : (
            <span
              className={`block size-2 rounded-full shadow-[0_0_12px_currentColor] ${presentation.dot}`}
            />
          )}
        </span>

        <select
          id={`status-${lead.id}`}
          value={selectedStatus}
          disabled={isUpdating}
          onChange={handleStatusChange}
          aria-busy={isUpdating}
          aria-describedby={
            feedback ? feedbackId : undefined
          }
          className={`min-h-10 w-full appearance-none rounded-xl border py-2 pl-8 pr-9 text-sm font-extrabold outline-none transition duration-200 focus:ring-4 disabled:cursor-wait disabled:border-[#4a4959]/50 disabled:bg-[#2a2d40]/55 disabled:text-[#83828a] ${presentation.select}`}
        >
          <option
            value="new"
            className="bg-[#131c31] text-[#f8fafc]"
          >
            New
          </option>

          <option
            value="contacted"
            className="bg-[#131c31] text-[#f8fafc]"
          >
            Contacted
          </option>

          <option
            value="closed"
            className="bg-[#131c31] text-[#f8fafc]"
          >
            Closed
          </option>
        </select>

        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#bcbcbc]"
        >
          <svg
            viewBox="0 0 20 20"
            fill="none"
            className="size-4"
          >
            <path
              d="m6 8 4 4 4-4"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>

      <div
        id={feedback ? feedbackId : undefined}
        className="mt-2 min-h-5"
        aria-live="polite"
        aria-atomic="true"
      >
        {isUpdating && (
          <p className="flex items-center gap-2 text-xs font-semibold text-[#bcbcbc]">
            <span
              aria-hidden="true"
              className="size-1.5 animate-pulse rounded-full bg-[#d7d7d9]"
            />

            Saving status...
          </p>
        )}

        {!isUpdating && feedback && (
          <p
            role={
              feedback.type === "error"
                ? "alert"
                : "status"
            }
            className={`flex items-start gap-2 text-xs font-semibold leading-5 ${
              feedback.type === "success"
                ? "text-emerald-300"
                : "text-red-300"
            }`}
          >
            <span
              aria-hidden="true"
              className={`mt-0.5 grid size-4 shrink-0 place-items-center rounded-full text-[10px] font-black ${
                feedback.type === "success"
                  ? "bg-emerald-300/15"
                  : "bg-red-300/15"
              }`}
            >
              {feedback.type === "success"
                ? "✓"
                : "!"}
            </span>

            <span>{feedback.message}</span>
          </p>
        )}
      </div>
    </div>
  );
}