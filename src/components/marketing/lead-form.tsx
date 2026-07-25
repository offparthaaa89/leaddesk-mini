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
  "mt-2 w-full rounded-xl border bg-white px-4 py-3 text-[15px] text-slate-950 outline-none transition placeholder:text-slate-400 hover:border-slate-400 focus:ring-4 disabled:cursor-not-allowed disabled:border-slate-200 disabled:bg-slate-100 disabled:text-slate-500";

function getFieldClassName(hasError: boolean) {
  return `${baseFieldClassName} ${
    hasError
      ? "border-red-400 focus:border-red-600 focus:ring-red-100"
      : "border-slate-300 focus:border-blue-600 focus:ring-blue-100"
  }`;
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

  const messageValue = useWatch({
    control,
    name: "message",
    defaultValue: "",
  });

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
          const fieldMessage =
            responseBody.errors?.[fieldName]?.[0];
  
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
            responseBody.errors?.form?.[0] ??
            responseBody.message,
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
        // Client-side validation failed, so no request was sent.
        submissionLockRef.current = false;
      },
    )(event);
  };

  return (
    <form
      className="rounded-3xl border border-slate-200 bg-white p-5 shadow-[0_24px_70px_-32px_rgba(15,23,42,0.35)] sm:p-7"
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
      <div className="mb-6">
        <p className="text-sm font-semibold text-blue-700">
          Project enquiry
        </p>

        <h3
          id="lead-form-title"
          className="mt-2 text-2xl font-bold tracking-tight text-slate-950"
        >
          Tell us what you are trying to achieve.
        </h3>

        <p className="mt-2 text-sm leading-6 text-slate-600">
          Share enough context for us to understand your business,
          priorities, and likely project scope.
        </p>

        <p className="mt-3 text-xs text-slate-500">
          Fields marked{" "}
          <span
            className="font-bold text-red-600"
            aria-hidden="true"
          >
            *
          </span>{" "}
          are required.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="name"
            className="text-sm font-semibold text-slate-800"
          >
            Name{" "}
            <span aria-hidden="true" className="text-red-600">
              *
            </span>
          </label>

          <input
            id="name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            maxLength={100}
            required
            disabled={isSubmitting}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={
              errors.name ? "name-error" : undefined
            }
            className={getFieldClassName(Boolean(errors.name))}
            {...register("name")}
          />

          {errors.name && (
            <p
              id="name-error"
              className="mt-2 text-sm font-medium text-red-700"
            >
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="text-sm font-semibold text-slate-800"
          >
            Work email{" "}
            <span aria-hidden="true" className="text-red-600">
              *
            </span>
          </label>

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
            aria-describedby={
              errors.email ? "email-error" : undefined
            }
            className={getFieldClassName(Boolean(errors.email))}
            {...register("email")}
          />

          {errors.email && (
            <p
              id="email-error"
              className="mt-2 text-sm font-medium text-red-700"
            >
              {errors.email.message}
            </p>
          )}
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="budgetRange"
          className="text-sm font-semibold text-slate-800"
        >
          Estimated budget{" "}
          <span aria-hidden="true" className="text-red-600">
            *
          </span>
        </label>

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
          className={getFieldClassName(
            Boolean(errors.budgetRange),
          )}
          {...register("budgetRange")}
        >
          <option value="">Select the closest range</option>

          {BUDGET_RANGES.map((budgetRange) => (
            <option key={budgetRange} value={budgetRange}>
              {budgetRange}
            </option>
          ))}
        </select>

        <p
          id="budget-help"
          className="mt-2 text-xs leading-5 text-slate-500"
        >
          A range helps us recommend a realistic scope rather than
          overselling.
        </p>

        {errors.budgetRange && (
          <p
            id="budget-range-error"
            className="mt-2 text-sm font-medium text-red-700"
          >
            {errors.budgetRange.message}
          </p>
        )}
      </div>

      <div className="mt-5">
        <div className="flex items-end justify-between gap-4">
          <label
            htmlFor="message"
            className="text-sm font-semibold text-slate-800"
          >
            What do you need help with?{" "}
            <span aria-hidden="true" className="text-red-600">
              *
            </span>
          </label>

          <span
            id="message-counter"
            className={`text-xs font-medium ${
              messageValue.length >= 1900
                ? "text-amber-700"
                : "text-slate-500"
            }`}
          >
            {messageValue.length}/2000
          </span>
        </div>

        <textarea
          id="message"
          rows={5}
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
          <p
            id="message-error"
            className="mt-2 text-sm font-medium text-red-700"
          >
            {errors.message.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:bg-slate-400"
      >
        {isSubmitting
          ? "Sending enquiry..."
          : "Request a project plan"}

        {!isSubmitting && (
          <span aria-hidden="true" className="ml-2">
            →
          </span>
        )}
      </button>

      <div
        className="mt-4"
        aria-live="polite"
        aria-atomic="true"
      >
        {submissionFeedback.type === "success" && (
          <p
            role="status"
            className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800"
          >
            {submissionFeedback.message}
          </p>
        )}

        {submissionFeedback.type === "error" && (
          <p
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-800"
          >
            {submissionFeedback.message}
          </p>
        )}
      </div>

      <p className="mt-4 text-center text-xs leading-5 text-slate-500">
        Your details will only be used to review and respond to this
        enquiry.
      </p>
    </form>
  );
}