const fieldClassName =
  "mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-[15px] text-slate-950 outline-none transition placeholder:text-slate-400 hover:border-slate-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-100";

export function LeadForm() {
  return (
    <form
      className="rounded-3xl border border-slate-200 bg-white p-5 shadow-[0_24px_70px_-32px_rgba(15,23,42,0.35)] sm:p-7"
      aria-labelledby="lead-form-title"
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
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="name"
            className="text-sm font-semibold text-slate-800"
          >
            Name
          </label>

          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            className={fieldClassName}
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="text-sm font-semibold text-slate-800"
          >
            Work email
          </label>

          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="you@company.com"
            className={fieldClassName}
          />
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="budgetRange"
          className="text-sm font-semibold text-slate-800"
        >
          Estimated budget
        </label>

        <select
          id="budgetRange"
          name="budgetRange"
          defaultValue=""
          className={fieldClassName}
        >
          <option value="" disabled>
            Select the closest range
          </option>
          <option value="Under $1,000">Under $1,000</option>
          <option value="$1,000–$3,000">$1,000–$3,000</option>
          <option value="$3,000–$5,000">$3,000–$5,000</option>
          <option value="$5,000–$10,000">$5,000–$10,000</option>
          <option value="$10,000+">$10,000+</option>
        </select>

        <p className="mt-2 text-xs leading-5 text-slate-500">
          A range helps us recommend a realistic scope rather than overselling.
        </p>
      </div>

      <div className="mt-5">
        <label
          htmlFor="message"
          className="text-sm font-semibold text-slate-800"
        >
          What do you need help with?
        </label>

        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder="Tell us about your business, current website, biggest challenge, and desired outcome."
          className={fieldClassName}
        />
      </div>

      <button
        type="button"
        className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
      >
        Request a project plan
        <span aria-hidden="true" className="ml-2">
          →
        </span>
      </button>

      <p className="mt-4 text-center text-xs leading-5 text-slate-500">
        Your details will only be used to review and respond to this enquiry.
      </p>
    </form>
  );
}