"use client";

import { useRouter } from "next/navigation";
import {
  useId,
  useRef,
  useState,
} from "react";

import { createClient } from "@/lib/supabase/client";

export function LogoutButton() {
  const router = useRouter();
  const errorId = useId();
  const requestLockRef = useRef(false);

  const [isSigningOut, setIsSigningOut] =
    useState(false);

  const [errorMessage, setErrorMessage] =
    useState("");

  async function handleLogout() {
    if (
      requestLockRef.current ||
      isSigningOut
    ) {
      return;
    }

    requestLockRef.current = true;
    setIsSigningOut(true);
    setErrorMessage("");

    try {
      const supabase = createClient();

      const { error } =
        await supabase.auth.signOut();

      if (error) {
        setErrorMessage(
          "We could not sign you out. Try again.",
        );

        return;
      }

      router.replace("/admin/login");
      router.refresh();
    } catch {
      setErrorMessage(
        "We could not connect to the authentication service.",
      );
    } finally {
      setIsSigningOut(false);
      requestLockRef.current = false;
    }
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={handleLogout}
        disabled={isSigningOut}
        aria-busy={isSigningOut}
        aria-describedby={
          errorMessage ? errorId : undefined
        }
        className="group inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-[#bcbcbc]/20 bg-[#2a2d40]/60 px-3 py-2 text-sm font-extrabold text-[#d7d7d9] shadow-[0_10px_25px_rgba(0,0,0,0.18)] transition duration-200 hover:-translate-y-0.5 hover:border-red-300/35 hover:bg-red-300/10 hover:text-red-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#bcbcbc] disabled:cursor-wait disabled:border-[#4a4959]/50 disabled:bg-[#2a2d40]/45 disabled:text-[#83828a] disabled:shadow-none sm:px-4"
      >
        {isSigningOut ? (
          <>
            <span
              aria-hidden="true"
              className="size-4 animate-spin rounded-full border-2 border-[#83828a]/45 border-t-[#d7d7d9]"
            />

            <span className="hidden sm:inline">
              Signing out...
            </span>

            <span className="sm:hidden">
              Wait
            </span>
          </>
        ) : (
          <>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
            >
              <path
                d="M10 5H6.75A1.75 1.75 0 0 0 5 6.75v10.5A1.75 1.75 0 0 0 6.75 19H10"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />

              <path
                d="M13.5 8.5 17 12l-3.5 3.5M17 12H9"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <span>Log out</span>
          </>
        )}
      </button>

      {errorMessage && (
        <div
          id={errorId}
          role="alert"
          className="absolute right-0 top-full z-50 mt-3 w-72 max-w-[calc(100vw-2.5rem)] rounded-xl border border-red-300/25 bg-[#1b1d2b]/95 p-3 shadow-[0_18px_50px_rgba(0,0,0,0.38)] backdrop-blur-xl"
        >
          <div className="flex items-start gap-3">
            <span
              aria-hidden="true"
              className="grid size-7 shrink-0 place-items-center rounded-lg bg-red-300/10 text-xs font-black text-red-200"
            >
              !
            </span>

            <div>
              <p className="text-xs font-extrabold text-red-100">
                Sign-out unsuccessful
              </p>

              <p className="mt-1 text-xs leading-5 text-red-200/80">
                {errorMessage}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}