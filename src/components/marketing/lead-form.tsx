"use client";

import {
  useRef,
  useState,
  type FormEvent,
} from "react";
import {
  useForm,
  useWatch,
  type SubmitHandler,
} from "react-hook-form";

import { leadFormResolver } from "@/lib/validation/lead-resolver";
import {
  BUDGET_RANGES,
  type LeadFormValues,
} from "@/lib/validation/lead";

const baseFieldClassName =
  "form-control mt-2 rounded-xl px-4 py-3 text-[15px] disabled:cursor-not-allowed";

function getFieldClassName(hasError: boolean) {
  return `${baseFieldClassName} ${hasError ? "border-red-300/75" : ""}`;
}

type LeadApiResponse =
  | {
      success: true;
      message: string;
    }
  | {
      success: false;
      message: string;
      errors?: Record<string, string[]>;
    };

type SubmissionFeedback = {
  type: "idle" | "success" | "error";
  message: string;
};

const formFieldNames = [
  "name",
  "email",
  "budgetRange",
  "message",
] as const;

function isLeadApiResponse(value: unknown): value is LeadApiResponse {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return false;
  }

  const candidate = value as {
    success?: unknown;
    message?: unknown;
    errors?: unknown;
  };

  if (
    typeof candidate.success !== "boolean" ||
    typeof candidate.message !== "string"
  ) {
    return false;
  }

  if (candidate.errors === undefined) {
    return true;
  }

  if (
    !candidate.errors ||
    typeof candidate.errors !== "object" ||
    Array.isArray(candidate.errors)
  ) {
    return false;
  }

  return Object.values(
    candidate.errors as Record<string, unknown>,
  ).every(
    (messages) =>
      Array.isArray(messages) &&
      messages.every((message) => typeof message === "string"),
  );
}

function FieldIcon({ type }: { type: "person" | "email" | "budget" }) {
  if (type === "person") {
    return (
      <svg viewBox="0 0 24 24" className="size-4" fill="none" aria-hidden="true">
        <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" stroke="currentColor" strokeWidth="1.8" />
        <path d="M4.5 20c.7-3.7 3.1-5.5 7.5-5.5s6.8 1.8 7.5 5.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }

  if (type === "email") {
    return (
      <svg viewBox="0 0 24 24" className="size-4" fill="none" aria-hidden="true">
        <path d="M4 6.5h16v11H4v-11Z" stroke="currentColor" strokeWidth="1.8" />
        <path d="m5 7.5 7 5 7-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="none" aria-hidden="true">
      <path d="M4 7.5h16v10H4v-10Z" stroke="currentColor" strokeWidth="1.8" />
      <path d="M8 12h.01M16 12h.01" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M12 9.8c-1.2 0-2 .7-2 1.5s.7 1.2 2 1.5c1.3.3 2 .7 2 1.5s-.8 1.5-2 1.5m0-6v-.9m0 7.8v-.9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function LeadForm() {
  const submissionLockRef = useRef(false);

  const [submissionFeedback, setSubmissionFeedback] =
    useState<SubmissionFeedback>({
      type: "idle",
      message: "",
    });

  const {
    register,
    handleSubmit,
    control,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LeadFormValues>({
    resolver: leadFormResolver,
    mode: "onBlur",
    reValidateMode: "onChange",
    criteriaMode: "firstError",
    shouldFocusError: true,
    defaultValues: {
      name: "",
      email: "",
      budgetRange: undefined,
      message: "",
    },
  });

  const nameValue = useWatch({
    control,
    name: "name",
    defaultValue: "",
  });
  const emailValue = useWatch({
    control,
    name: "email",
    defaultValue: "",
  });
  const budgetValue = useWatch({
    control,
    name: "budgetRange",
  });
  const messageValue = useWatch({
    control,
    name: "message",
    defaultValue: "",
  });

  const completedFields = [
    nameValue.trim().length >= 2,
    emailValue.includes("@"),
    Boolean(budgetValue),
    messageValue.trim().length >= 20,
  ].filter(Boolean).length;

  const completionPercentage = completedFields * 25;

  const onSubmit: SubmitHandler<LeadFormValues> = async (values) => {
    setSubmissionFeedback({
      type: "idle",
      message: "",
    });

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      const responseBody: unknown = await response.json();

      if (!isLeadApiResponse(responseBody)) {
        throw new Error("The server returned an unexpected response.");
      }

      if (!responseBody.success) {
        let shouldFocusFirstError = true;

        for (const fieldName of formFieldNames) {
          const fieldMessage = responseBody.errors?.[fieldName]?.[0];

          if (!fieldMessage) {
            continue;
          }

          setError(
            fieldName,
            {
              type: "server",
              message: fieldMessage,
            },
            {
              shouldFocus: shouldFocusFirstError,
            },
          );

          shouldFocusFirstError = false;
        }

        setSubmissionFeedback({
          type: "error",
          message:
            responseBody.errors?.form?.[0] ?? responseBody.message,
        });

        return;
      }

      if (!response.ok) {
        throw new Error("The server could not complete the request.");
      }

      reset();

      setSubmissionFeedback({
        type: "success",
        message: responseBody.message,
      });
    } catch {
      setSubmissionFeedback({
        type: "error",
        message:
          "We could not connect to the server. Check your connection and try again.",
      });
    } finally {
      submissionLockRef.current = false;
    }
  };

  const handleFormSubmit = (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    if (submissionLockRef.current) {
      return;
    }

    submissionLockRef.current = true;

    void handleSubmit(
      onSubmit,
      () => {
        submissionLockRef.current = false;
      },
    )(event);
  };

  return (
    <form
      className="form-shell rounded-[1.75rem] p-5 sm:p-7"
      aria-labelledby="lead-form-title"
      aria-busy={isSubmitting}
      noValidate
      onChange={() => {
        if (submissionFeedback.type !== "idle") {
          setSubmissionFeedback({
            type: "idle",
            message: "",
          });
        }
      }}
      onSubmit={handleFormSubmit}
    >
      <div className="flex flex-col gap-5 border-b border-white/10 pb-6 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="section-kicker">Project enquiry</p>
          <h3
            id="lead-form-title"
            className="silver-text mt-2 text-2xl font-extrabold tracking-tight"
          >
            Tell us what you are trying to achieve.
          </h3>
          <p className="mt-2 max-w-xl text-sm leading-6 text-[#bcbcbc]">
            Share enough context for us to understand your business,
            priorities, and likely project scope.
          </p>
        </div>

        <div className="shrink-0 rounded-2xl border border-white/10 bg-white/[0.035] px-4 py-3">
          <p className="text-[10px] font-black uppercase tracking-[0.14em] text-[#83828a]">
            Enquiry status
          </p>
          <div className="mt-1 flex items-center gap-2">
            <span className="pulse-dot" />
            <span className="text-sm font-extrabold text-[#d8d8da]">
              Ready to review
            </span>
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.025] p-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-extrabold text-[#d8d8da]">
              Enquiry completeness
            </p>
            <p className="mt-1 text-[11px] text-[#83828a]">
              Complete all four fields for a useful project brief.
            </p>
          </div>
          <span className="text-sm font-black text-[#d8d8da]">
            {completionPercentage}%
          </span>
        </div>
        <div
          className="form-progress-track mt-3"
          role="progressbar"
          aria-label="Enquiry completion"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={completionPercentage}
        >
          <div
            className="form-progress-bar"
            style={{ width: `${completionPercentage}%` }}
          />
        </div>
      </div>

      <p className="mt-5 text-xs text-[#83828a]">
        Fields marked <span className="font-black text-red-300">*</span> are
        required.
      </p>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-bold text-[#f8fafc]">
            Name <span className="text-red-300">*</span>
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute left-4 top-1/2 z-10 mt-1 -translate-y-1/2 text-[#83828a]">
              <FieldIcon type="person" />
            </span>
            <input
              id="name"
              type="text"
              autoComplete="name"
              placeholder="Your full name"
              maxLength={100}
              required
              disabled={isSubmitting}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
              className={`${getFieldClassName(Boolean(errors.name))} pl-11`}
              {...register("name")}
            />
          </div>
          {errors.name && (
            <p id="name-error" className="mt-2 text-sm font-semibold text-red-300">
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="text-sm font-bold text-[#f8fafc]">
            Work email <span className="text-red-300">*</span>
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute left-4 top-1/2 z-10 mt-1 -translate-y-1/2 text-[#83828a]">
              <FieldIcon type="email" />
            </span>
            <input
              id="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              placeholder="you@company.com"
              maxLength={254}
              required
              disabled={isSubmitting}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
              className={`${getFieldClassName(Boolean(errors.email))} pl-11`}
              {...register("email")}
            />
          </div>
          {errors.email && (
            <p id="email-error" className="mt-2 text-sm font-semibold text-red-300">
              {errors.email.message}
            </p>
          )}
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="budgetRange"
          className="text-sm font-bold text-[#f8fafc]"
        >
          Estimated budget <span className="text-red-300">*</span>
        </label>
        <div className="relative">
          <span className="pointer-events-none absolute left-4 top-1/2 z-10 mt-1 -translate-y-1/2 text-[#83828a]">
            <FieldIcon type="budget" />
          </span>
          <select
            id="budgetRange"
            required
            disabled={isSubmitting}
            aria-invalid={Boolean(errors.budgetRange)}
            aria-describedby={
              errors.budgetRange
                ? "budget-help budget-range-error"
                : "budget-help"
            }
            className={`${getFieldClassName(Boolean(errors.budgetRange))} pl-11`}
            {...register("budgetRange")}
          >
            <option value="">Select the closest range</option>
            {BUDGET_RANGES.map((budgetRange) => (
              <option key={budgetRange} value={budgetRange}>
                {budgetRange}
              </option>
            ))}
          </select>
        </div>
        <p id="budget-help" className="mt-2 text-xs leading-5 text-[#83828a]">
          A range helps us recommend a realistic scope rather than overselling.
        </p>
        {errors.budgetRange && (
          <p
            id="budget-range-error"
            className="mt-2 text-sm font-semibold text-red-300"
          >
            {errors.budgetRange.message}
          </p>
        )}
      </div>

      <div className="mt-5">
        <div className="flex items-end justify-between gap-4">
          <label htmlFor="message" className="text-sm font-bold text-[#f8fafc]">
            What do you need help with? <span className="text-red-300">*</span>
          </label>
          <span
            id="message-counter"
            className={`text-xs font-bold ${
              messageValue.length >= 1900
                ? "text-amber-300"
                : "text-[#83828a]"
            }`}
          >
            {messageValue.length}/2000
          </span>
        </div>
        <textarea
          id="message"
          rows={6}
          placeholder="Tell us about your business, current website, biggest challenge, and desired outcome."
          minLength={20}
          maxLength={2000}
          required
          disabled={isSubmitting}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={
            errors.message
              ? "message-counter message-error"
              : "message-counter"
          }
          className={getFieldClassName(Boolean(errors.message))}
          {...register("message")}
        />
        {errors.message && (
          <p id="message-error" className="mt-2 text-sm font-semibold text-red-300">
            {errors.message.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="primary-cta mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-xl px-5 py-3 text-sm font-extrabold disabled:cursor-not-allowed disabled:opacity-55"
      >
        {isSubmitting ? (
          <>
            <span aria-hidden="true" className="submit-spinner mr-2" />
            Sending enquiry...
          </>
        ) : (
          <>
            Request a project plan
            <span aria-hidden="true" className="ml-2">
              →
            </span>
          </>
        )}
      </button>

      <div className="mt-4" aria-live="polite" aria-atomic="true">
        {submissionFeedback.type === "success" && (
          <div
            role="status"
            className="flex items-start gap-3 rounded-2xl border border-emerald-300/25 bg-emerald-300/10 px-4 py-4 text-sm font-semibold text-emerald-200"
          >
            <span className="grid size-7 shrink-0 place-items-center rounded-full bg-emerald-300/15 text-xs font-black">
              ✓
            </span>
            <p className="pt-1">{submissionFeedback.message}</p>
          </div>
        )}

        {submissionFeedback.type === "error" && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-2xl border border-red-300/25 bg-red-300/10 px-4 py-4 text-sm font-semibold text-red-200"
          >
            <span className="grid size-7 shrink-0 place-items-center rounded-full bg-red-300/15 text-xs font-black">
              !
            </span>
            <p className="pt-1">{submissionFeedback.message}</p>
          </div>
        )}
      </div>

      <div className="mt-5 flex flex-col gap-3 border-t border-white/10 pt-5 text-xs text-[#83828a] sm:flex-row sm:items-center sm:justify-between">
        <p>Your details are used only to review and respond to this enquiry.</p>
        <div className="flex items-center gap-3 font-bold text-[#bcbcbc]">
          <span>Private</span>
          <span aria-hidden="true" className="size-1 rounded-full bg-[#4a4959]" />
          <span>No spam</span>
        </div>
      </div>
    </form>
  );
}