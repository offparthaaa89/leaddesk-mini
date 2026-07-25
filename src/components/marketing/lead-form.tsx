"use client";

import { useState } from "react";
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
  "mt-2 w-full rounded-xl border bg-white px-4 py-3 text-[15px] text-slate-950 outline-none transition placeholder:text-slate-400 hover:border-slate-400 focus:ring-4 disabled:cursor-not-allowed disabled:bg-slate-100";

function getFieldClassName(hasError: boolean) {
  return `${baseFieldClassName} ${
    hasError
      ? "border-red-400 focus:border-red-600 focus:ring-red-100"
      : "border-slate-300 focus:border-blue-600 focus:ring-blue-100"
  }`;
}

export function LeadForm() {
  const [validationPassed, setValidationPassed] = useState(false);

  const {
    register,
    handleSubmit,
    control,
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

  const onSubmit: SubmitHandler<LeadFormValues> = () => {
    /*
     * Temporary Stage 5 checkpoint:
     * The form values passed client-side validation.
     * Stage 7 will replace this with the real API request.
     */
    setValidationPassed(true);
  };

  return (
    <form
      className="rounded-3xl border border-slate-200 bg-white p-5 shadow-[0_24px_70px_-32px_rgba(15,23,42,0.35)] sm:p-7"
      aria-labelledby="lead-form-title"
      noValidate
      onChange={() => {
        if (validationPassed) {
          setValidationPassed(false);
        }
      }}
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className="mb-6">
        <p className="text-sm font-semibold text-blue-700">Project enquiry</p>

        <h3
          id="lead-form-title"
          className="mt-2 text-2xl font-bold tracking-tight text-slate-950"
        >
          Tell us what you are trying to achieve.
        </h3>

        <p className="mt-2 text-sm leading-6 text-slate-600">
          Share enough context for us to understand your business, priorities,
          and likely project scope.
        </p>

        <p className="mt-3 text-xs text-slate-500">
          Fields marked{" "}
          <span className="font-bold text-red-600" aria-hidden="true">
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
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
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
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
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
          aria-invalid={Boolean(errors.budgetRange)}
          aria-describedby={
            errors.budgetRange
              ? "budget-help budget-range-error"
              : "budget-help"
          }
          className={getFieldClassName(Boolean(errors.budgetRange))}
          {...register("budgetRange")}
        >
          <option value="">Select the closest range</option>

          {BUDGET_RANGES.map((budgetRange) => (
            <option key={budgetRange} value={budgetRange}>
              {budgetRange}
            </option>
          ))}
        </select>

        <p id="budget-help" className="mt-2 text-xs leading-5 text-slate-500">
          A range helps us recommend a realistic scope rather than overselling.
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
        {isSubmitting ? "Reviewing details..." : "Request a project plan"}

        {!isSubmitting && (
          <span aria-hidden="true" className="ml-2">
            →
          </span>
        )}
      </button>

      <div aria-live="polite">
        {validationPassed && (
          <p
            role="status"
            className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800"
          >
            Your details are valid. Secure database submission will be
            connected in the next stage.
          </p>
        )}
      </div>

      <p className="mt-4 text-center text-xs leading-5 text-slate-500">
        Your details will only be used to review and respond to this enquiry.
      </p>
    </form>
  );
}