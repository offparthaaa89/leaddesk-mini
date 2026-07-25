"use client";

import { useRouter } from "next/navigation";
import {
  useRef,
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

const baseInputClassName =
  "w-full rounded-xl border bg-[#131c31]/85 px-4 py-3.5 text-sm font-medium text-[#f8fafc] outline-none transition duration-200 placeholder:text-[#83828a] hover:border-[#83828a]/70 focus:border-[#bcbcbc] focus:ring-4 focus:ring-[#bcbcbc]/10 disabled:cursor-not-allowed disabled:border-[#4a4959]/40 disabled:bg-[#2a2d40]/55 disabled:text-[#83828a]";

function getInputClassName(hasError: boolean) {
  return `${baseInputClassName} ${
    hasError
      ? "border-red-400/70 focus:border-red-400 focus:ring-red-400/10"
      : "border-[#4a4959]/80"
  }`;
}

function getInputIconClassName(hasError: boolean) {
  return `pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 transition ${
    hasError
      ? "text-red-300"
      : "text-[#83828a] peer-focus:text-[#d7d7d9]"
  }`;
}

export function AdminLoginForm() {
  const router = useRouter();
  const submissionLockRef = useRef(false);

  const [fieldErrors, setFieldErrors] =
    useState<LoginFieldErrors>({});

  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const [isPasswordVisible, setIsPasswordVisible] =
    useState(false);

  function clearFieldError(
    field: keyof AdminLoginValues,
  ) {
    setFieldErrors((currentErrors) => {
      if (!currentErrors[field]) {
        return currentErrors;
      }

      const nextErrors = {
        ...currentErrors,
      };

      delete nextErrors[field];

      return nextErrors;
    });

    if (formError) {
      setFormError("");
    }
  }

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    if (
      submissionLockRef.current ||
      isSubmitting
    ) {
      return;
    }

    submissionLockRef.current = true;

    setFieldErrors({});
    setFormError("");

    const formData = new FormData(
      event.currentTarget,
    );

    const validationResult =
      adminLoginSchema.safeParse({
        email: formData.get("email"),
        password: formData.get("password"),
      });

    if (!validationResult.success) {
      const nextFieldErrors: LoginFieldErrors =
        {};

      for (const issue of validationResult.error
        .issues) {
        const field = issue.path[0];

        if (
          (field === "email" ||
            field === "password") &&
          !nextFieldErrors[field]
        ) {
          nextFieldErrors[field] =
            issue.message;
        }
      }

      setFieldErrors(nextFieldErrors);
      submissionLockRef.current = false;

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
         * Keep this message deliberately generic.
         * It must not reveal whether an email account exists.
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
        "We could not connect to the authentication service. Check your connection and try again.",
      );
    } finally {
      setIsSubmitting(false);
      submissionLockRef.current = false;
    }
  }

  return (
    <form
      noValidate
      aria-busy={isSubmitting}
      onSubmit={handleSubmit}
      className="mt-7"
    >
      <div>
        <div className="flex items-center justify-between gap-4">
          <label
            htmlFor="admin-email"
            className="text-sm font-bold text-[#f8fafc]"
          >
            Admin email
          </label>

          <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#83828a]">
            Required
          </span>
        </div>

        <div className="relative mt-2">
          <span
            aria-hidden="true"
            className={getInputIconClassName(
              Boolean(fieldErrors.email),
            )}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="size-4"
            >
              <path
                d="M4 6.75A1.75 1.75 0 0 1 5.75 5h12.5A1.75 1.75 0 0 1 20 6.75v10.5A1.75 1.75 0 0 1 18.25 19H5.75A1.75 1.75 0 0 1 4 17.25V6.75Z"
                stroke="currentColor"
                strokeWidth="1.7"
              />
              <path
                d="m5.25 7 5.56 4.46a1.9 1.9 0 0 0 2.38 0L18.75 7"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
            </svg>
          </span>

          <input
            id="admin-email"
            name="email"
            type="email"
            autoComplete="username"
            inputMode="email"
            placeholder="admin@example.com"
            disabled={isSubmitting}
            aria-invalid={Boolean(
              fieldErrors.email,
            )}
            aria-describedby={
              fieldErrors.email
                ? "admin-email-error"
                : "admin-email-help"
            }
            onChange={() => {
              clearFieldError("email");
            }}
            className={`${getInputClassName(
              Boolean(fieldErrors.email),
            )} peer pl-11`}
          />
        </div>

        {fieldErrors.email ? (
          <p
            id="admin-email-error"
            role="alert"
            className="mt-2 flex items-start gap-2 text-sm font-semibold text-red-300"
          >
            <span
              aria-hidden="true"
              className="mt-0.5"
            >
              !
            </span>

            {fieldErrors.email}
          </p>
        ) : (
          <p
            id="admin-email-help"
            className="mt-2 text-xs leading-5 text-[#83828a]"
          >
            Use the dedicated LeadDesk demo
            administrator account.
          </p>
        )}
      </div>

      <div className="mt-5">
        <div className="flex items-center justify-between gap-4">
          <label
            htmlFor="admin-password"
            className="text-sm font-bold text-[#f8fafc]"
          >
            Password
          </label>

          <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#83828a]">
            Secure
          </span>
        </div>

        <div className="relative mt-2">
          <span
            aria-hidden="true"
            className={getInputIconClassName(
              Boolean(fieldErrors.password),
            )}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="size-4"
            >
              <path
                d="M7.25 10V7.75a4.75 4.75 0 0 1 9.5 0V10"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
              <path
                d="M5.75 10h12.5A1.75 1.75 0 0 1 20 11.75v6.5A1.75 1.75 0 0 1 18.25 20H5.75A1.75 1.75 0 0 1 4 18.25v-6.5A1.75 1.75 0 0 1 5.75 10Z"
                stroke="currentColor"
                strokeWidth="1.7"
              />
              <path
                d="M12 14v2"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
            </svg>
          </span>

          <input
            id="admin-password"
            name="password"
            type={
              isPasswordVisible
                ? "text"
                : "password"
            }
            autoComplete="current-password"
            placeholder="Enter your password"
            disabled={isSubmitting}
            aria-invalid={Boolean(
              fieldErrors.password,
            )}
            aria-describedby={
              fieldErrors.password
                ? "admin-password-error"
                : "admin-password-help"
            }
            onChange={() => {
              clearFieldError("password");
            }}
            className={`${getInputClassName(
              Boolean(fieldErrors.password),
            )} peer pl-11 pr-20`}
          />

          <button
            type="button"
            disabled={isSubmitting}
            aria-pressed={isPasswordVisible}
            aria-label={
              isPasswordVisible
                ? "Hide password"
                : "Show password"
            }
            onClick={() => {
              setIsPasswordVisible(
                (currentValue) =>
                  !currentValue,
              );
            }}
            className="absolute right-2 top-1/2 min-h-9 -translate-y-1/2 rounded-lg px-3 text-xs font-bold text-[#bcbcbc] transition hover:bg-[#4a4959]/50 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#bcbcbc] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isPasswordVisible
              ? "Hide"
              : "Show"}
          </button>
        </div>

        {fieldErrors.password ? (
          <p
            id="admin-password-error"
            role="alert"
            className="mt-2 flex items-start gap-2 text-sm font-semibold text-red-300"
          >
            <span
              aria-hidden="true"
              className="mt-0.5"
            >
              !
            </span>

            {fieldErrors.password}
          </p>
        ) : (
          <p
            id="admin-password-help"
            className="mt-2 text-xs leading-5 text-[#83828a]"
          >
            Your password is sent securely through
            Supabase authentication.
          </p>
        )}
      </div>

      <div
        className="mt-5 min-h-0"
        aria-live="polite"
        aria-atomic="true"
      >
        {formError && (
          <div
            role="alert"
            className="relative overflow-hidden rounded-xl border border-red-400/25 bg-red-400/10 px-4 py-3.5"
          >
            <div
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-1 bg-red-400/70"
            />

            <div className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="grid size-7 shrink-0 place-items-center rounded-lg bg-red-400/15 text-xs font-black text-red-200"
              >
                !
              </span>

              <div>
                <p className="text-sm font-bold text-red-100">
                  Sign-in unsuccessful
                </p>

                <p className="mt-1 text-sm leading-5 text-red-200/85">
                  {formError}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="group relative mt-6 inline-flex min-h-12 w-full items-center justify-center overflow-hidden rounded-xl border border-[#d7d7d9]/35 bg-[#bcbcbc] px-5 py-3 text-sm font-extrabold text-[#0b162a] shadow-[0_14px_35px_rgba(0,0,0,0.28)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#d7d7d9] hover:shadow-[0_18px_45px_rgba(0,0,0,0.36)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#bcbcbc] disabled:cursor-not-allowed disabled:border-[#4a4959]/70 disabled:bg-[#4a4959] disabled:text-[#83828a] disabled:shadow-none"
      >
        <span
          aria-hidden="true"
          className="absolute inset-y-0 left-[-35%] w-1/4 -skew-x-12 bg-white/35 blur-md transition-all duration-700 group-hover:left-[120%] group-disabled:hidden"
        />

        {isSubmitting ? (
          <span className="relative flex items-center gap-3">
            <span
              aria-hidden="true"
              className="size-4 animate-spin rounded-full border-2 border-[#0b162a]/30 border-t-[#0b162a]"
            />

            Verifying credentials...
          </span>
        ) : (
          <span className="relative flex items-center gap-2">
            Sign in to LeadDesk

            <span
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-1"
            >
              →
            </span>
          </span>
        )}
      </button>

      <div className="mt-5 flex items-center justify-center gap-2 text-center text-xs leading-5 text-[#83828a]">
        <span
          aria-hidden="true"
          className="size-1.5 rounded-full bg-emerald-300"
        />

        Access is limited to the authorised demo
        administrator.
      </div>
    </form>
  );
}