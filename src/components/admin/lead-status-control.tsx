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

  return (
    <div className="min-w-36">
      <label
        htmlFor={`status-${lead.id}`}
        className="sr-only"
      >
        Update status for {lead.name}
      </label>

      <select
        id={`status-${lead.id}`}
        value={selectedStatus}
        disabled={isUpdating}
        onChange={handleStatusChange}
        aria-busy={isUpdating}
        aria-describedby={
          feedback ? feedbackId : undefined
        }
        className="min-h-10 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm font-semibold text-slate-800 outline-none transition hover:border-slate-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 disabled:cursor-wait disabled:bg-slate-100 disabled:text-slate-500"
      >
        <option value="new">New</option>
        <option value="contacted">
          Contacted
        </option>
        <option value="closed">
          Closed
        </option>
      </select>

      {isUpdating && (
        <p className="mt-2 text-xs font-semibold text-slate-500">
          Saving...
        </p>
      )}

      {!isUpdating && feedback && (
        <p
          id={feedbackId}
          role={
            feedback.type === "error"
              ? "alert"
              : "status"
          }
          aria-live="polite"
          className={`mt-2 text-xs font-semibold ${
            feedback.type === "success"
              ? "text-emerald-700"
              : "text-red-700"
          }`}
        >
          {feedback.message}
        </p>
      )}
    </div>
  );
}