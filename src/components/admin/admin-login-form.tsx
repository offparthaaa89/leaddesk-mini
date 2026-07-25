"use client";

import { useRouter } from "next/navigation";
import {
  useState,
  type FormEvent,
} from "react";

import { createClient } from "@/lib/supabase/client";
import {
  adminLoginSchema,
  type AdminLoginValues,
} from "@/lib/validation/admin-login";

type LoginFieldErrors = Partial<
  Record<keyof AdminLoginValues, string>
>;

const inputClassName =
  "mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-950 outline-none transition placeholder:text-slate-400 hover:border-slate-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-100";

export function AdminLoginForm() {
  const router = useRouter();

  const [fieldErrors, setFieldErrors] =
    useState<LoginFieldErrors>({});

  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    setFieldErrors({});
    setFormError("");

    const formData = new FormData(event.currentTarget);

    const validationResult = adminLoginSchema.safeParse({
      email: formData.get("email"),
      password: formData.get("password"),
    });

    if (!validationResult.success) {
      const nextFieldErrors: LoginFieldErrors = {};

      for (const issue of validationResult.error.issues) {
        const field = issue.path[0];

        if (
          (field === "email" || field === "password") &&
          !nextFieldErrors[field]
        ) {
          nextFieldErrors[field] = issue.message;
        }
      }

      setFieldErrors(nextFieldErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      const supabase = createClient();

      const { error } =
        await supabase.auth.signInWithPassword(
          validationResult.data,
        );

      if (error) {
        /*
         * Keep this deliberately generic.
         * We should not reveal whether a particular email exists.
         */
        setFormError(
          "The email or password is incorrect.",
        );
        return;
      }

      router.replace("/admin");
      router.refresh();
    } catch {
      setFormError(
        "We could not connect to the authentication service. Try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form
      noValidate
      aria-busy={isSubmitting}
      onSubmit={handleSubmit}
      className="mt-8"
    >
      <div>
        <label
          htmlFor="admin-email"
          className="text-sm font-semibold text-slate-800"
        >
          Admin email
        </label>

        <input
          id="admin-email"
          name="email"
          type="email"
          autoComplete="username"
          inputMode="email"
          placeholder="admin@example.com"
          disabled={isSubmitting}
          aria-invalid={Boolean(fieldErrors.email)}
          aria-describedby={
            fieldErrors.email
              ? "admin-email-error"
              : undefined
          }
          className={inputClassName}
        />

        {fieldErrors.email && (
          <p
            id="admin-email-error"
            className="mt-2 text-sm font-medium text-red-700"
          >
            {fieldErrors.email}
          </p>
        )}
      </div>

      <div className="mt-5">
        <label
          htmlFor="admin-password"
          className="text-sm font-semibold text-slate-800"
        >
          Password
        </label>

        <input
          id="admin-password"
          name="password"
          type="password"
          autoComplete="current-password"
          placeholder="Enter your password"
          disabled={isSubmitting}
          aria-invalid={Boolean(fieldErrors.password)}
          aria-describedby={
            fieldErrors.password
              ? "admin-password-error"
              : undefined
          }
          className={inputClassName}
        />

        {fieldErrors.password && (
          <p
            id="admin-password-error"
            className="mt-2 text-sm font-medium text-red-700"
          >
            {fieldErrors.password}
          </p>
        )}
      </div>

      <div
        className="mt-5"
        aria-live="polite"
        aria-atomic="true"
      >
        {formError && (
          <p
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-800"
          >
            {formError}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:bg-slate-400"
      >
        {isSubmitting
          ? "Signing in..."
          : "Sign in to LeadDesk"}
      </button>

      <p className="mt-4 text-center text-xs leading-5 text-slate-500">
        Access is limited to the authorized demo administrator.
      </p>
    </form>
  );
}