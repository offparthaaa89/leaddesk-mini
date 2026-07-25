"use client";

import { useEffect, useRef } from "react";

import { LeadForm } from "@/components/marketing/lead-form";

const services = [
  {
    number: "01",
    title: "Conversion-focused websites",
    description:
      "Clear positioning, purposeful page structure, and strong calls to action designed around how customers actually make decisions.",
    outcome: "Best for businesses with an unclear or outdated website.",
    icon: "↗",
  },
  {
    number: "02",
    title: "Campaign landing pages",
    description:
      "Focused pages for specific offers, advertisements, launches, or customer segments without the distraction of a full website.",
    outcome: "Best for testing or promoting one defined offer.",
    icon: "◎",
  },
  {
    number: "03",
    title: "Lead-capture systems",
    description:
      "Reliable enquiry forms and lightweight lead workflows that prevent valuable customer requests from becoming lost messages.",
    outcome: "Best for teams managing enquiries manually.",
    icon: "⌁",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Clarify the commercial goal",
    description:
      "We identify the customer, the buying problem, and the action the website must generate before visual design begins.",
  },
  {
    number: "02",
    title: "Design the enquiry journey",
    description:
      "We structure the offer, proof, services, and calls to action around the questions a serious buyer needs answered.",
  },
  {
    number: "03",
    title: "Build, test, and hand over",
    description:
      "The experience is tested across devices, documented clearly, and delivered without unnecessary technical complexity.",
  },
];

const trustPoints = [
  {
    title: "Clear scope",
    description:
      "You know what is being delivered, what is not included, and which business problem each part is intended to solve.",
  },
  {
    title: "Visible progress",
    description:
      "Decisions are reviewed at practical checkpoints so the project never disappears into an unexplained black box.",
  },
  {
    title: "Practical handover",
    description:
      "The finished website is structured so another developer or internal team can understand and maintain it.",
  },
];

const outcomes = [
  ["Faster pages", "Performance supports trust and retention."],
  ["Clearer offers", "Customers understand what they are buying."],
  ["Useful enquiries", "Forms collect context, not just contact details."],
];

const revealDelayClasses = [
  "reveal-delay-1",
  "reveal-delay-2",
  "reveal-delay-3",
];

export function PublicLandingPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = pageRef.current;

    if (!root) {
      return;
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const revealElements = Array.from(
      root.querySelectorAll<HTMLElement>("[data-reveal]"),
    );

    let observer: IntersectionObserver | undefined;

    if (reducedMotion) {
      revealElements.forEach((element) => {
        element.classList.add("is-visible");
      });
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer?.unobserve(entry.target);
            }
          });
        },
        {
          rootMargin: "0px 0px -12% 0px",
          threshold: 0.14,
        },
      );

      revealElements.forEach((element) => {
        observer?.observe(element);
      });
    }

    const hero = root.querySelector<HTMLElement>("[data-hero]");

    function handlePointerMove(event: PointerEvent) {
      if (hero) {
        const heroRect = hero.getBoundingClientRect();
        const heroX = ((event.clientX - heroRect.left) / heroRect.width) * 100;
        const heroY = ((event.clientY - heroRect.top) / heroRect.height) * 100;

        hero.style.setProperty("--pointer-x", `${heroX}%`);
        hero.style.setProperty("--pointer-y", `${heroY}%`);
      }

      const target = event.target;

      if (!(target instanceof Element)) {
        return;
      }

      const card = target.closest<HTMLElement>("[data-spotlight-card]");

      if (!card) {
        return;
      }

      const cardRect = card.getBoundingClientRect();

      card.style.setProperty(
        "--card-x",
        `${event.clientX - cardRect.left}px`,
      );
      card.style.setProperty(
        "--card-y",
        `${event.clientY - cardRect.top}px`,
      );
    }

    root.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });

    return () => {
      observer?.disconnect();
      root.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  return (
    <div ref={pageRef} className="site-shell text-[#f8fafc]">
      <header className="nav-shell sticky top-0 z-50">
        <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
          <a
            href="#top"
            className="inline-flex min-w-0 items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#bcbcbc]"
            aria-label="NorthPeak Digital home"
          >
            <span
              aria-hidden="true"
              className="brand-mark grid size-9 shrink-0 place-items-center rounded-xl text-sm font-black text-[#0b162a]"
            >
              N
            </span>

            <span className="truncate text-sm font-extrabold tracking-tight sm:text-base">
              NorthPeak Digital
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 md:flex"
          >
            <a href="#services" className="nav-link text-sm font-semibold">
              Services
            </a>
            <a href="#process" className="nav-link text-sm font-semibold">
              Process
            </a>
            <a href="#approach" className="nav-link text-sm font-semibold">
              Why us
            </a>
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <a
              href="/admin/login"
              aria-label="Open the admin portal"
              className="secondary-cta inline-flex min-h-10 items-center justify-center rounded-xl px-3 py-2 text-xs font-extrabold sm:px-4 sm:text-sm"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="size-4 shrink-0"
              >
                <path
                  d="M7 10V8a5 5 0 0 1 10 0v2"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <rect
                  x="5"
                  y="10"
                  width="14"
                  height="10"
                  rx="3"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
                <path
                  d="M12 14v2"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>

              <span className="ml-2 hidden sm:inline">Admin portal</span>
            </a>

            <a
              href="#contact"
              className="primary-cta inline-flex min-h-10 items-center justify-center rounded-xl px-3 py-2 text-xs font-extrabold sm:px-4 sm:text-sm"
            >
              <span className="sm:hidden">Start</span>
              <span className="hidden sm:inline">Start a project</span>
              <span aria-hidden="true" className="ml-2 hidden sm:inline">
                ↗
              </span>
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        <section
          data-hero
          className="hero-interactive relative scroll-mt-24 text-white"
        >
          <div aria-hidden="true" className="hero-orb hero-orb-one" />
          <div aria-hidden="true" className="hero-orb hero-orb-two" />

          <div className="relative mx-auto grid max-w-7xl gap-14 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:px-10 lg:py-24 xl:gap-20">
            <div
              data-reveal
              className="reveal reveal-left max-w-2xl"
            >
              <div className="eyebrow">
                <span aria-hidden="true" className="pulse-dot" />
                Strategy, design, and development
              </div>

              <h1 className="silver-text mt-6 text-4xl font-extrabold leading-[1.04] tracking-[-0.045em] sm:text-5xl lg:text-[4rem]">
                Turn website attention into qualified business conversations.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-7 text-[#bcbcbc] sm:text-lg sm:leading-8">
                NorthPeak Digital creates conversion-focused websites and lead
                systems for service businesses that have outgrown generic
                templates, unclear messaging, and unreliable contact forms.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#contact"
                  className="primary-cta inline-flex min-h-12 items-center justify-center rounded-xl px-6 py-3 text-sm font-extrabold"
                >
                  Discuss your project
                  <span aria-hidden="true" className="ml-2">
                    →
                  </span>
                </a>

                <a
                  href="#services"
                  className="secondary-cta inline-flex min-h-12 items-center justify-center rounded-xl px-6 py-3 text-sm font-bold"
                >
                  Explore our services
                </a>
              </div>

              <div className="mt-8 grid max-w-lg grid-cols-3 gap-3">
                {[
                  ["01", "Clear offer"],
                  ["02", "Fast journey"],
                  ["03", "Useful leads"],
                ].map(([number, label]) => (
                  <div
                    key={number}
                    className="rounded-2xl border border-white/10 bg-white/[0.035] px-3 py-3"
                  >
                    <p className="text-xs font-extrabold text-[#83828a]">
                      {number}
                    </p>
                    <p className="mt-1 text-xs font-bold text-[#d8d8da] sm:text-sm">
                      {label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div
              data-reveal
              className="reveal reveal-right reveal-delay-1 relative mx-auto w-full max-w-xl lg:max-w-none"
            >
              <div className="glass-panel rounded-[2rem] p-3 sm:p-4">
                <div className="browser-frame rounded-[1.55rem]">
                  <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                    <div className="flex items-center gap-2">
                      <span className="size-2.5 rounded-full bg-red-400/80" />
                      <span className="size-2.5 rounded-full bg-amber-300/80" />
                      <span className="size-2.5 rounded-full bg-emerald-400/80" />
                    </div>

                    <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-3 py-1.5">
                      <span className="size-1.5 rounded-full bg-emerald-300" />
                      <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#bcbcbc]">
                        Live journey
                      </span>
                    </div>
                  </div>

                  <div className="p-5 sm:p-7">
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <p className="section-kicker">Enquiry architecture</p>
                        <h2 className="mt-2 max-w-md text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                          Make every next action feel obvious.
                        </h2>
                      </div>

                      <div className="shrink-0 rounded-2xl border border-white/10 bg-white/[0.04] p-3 text-right">
                        <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#83828a]">
                          Journey clarity
                        </p>
                        <p className="mt-1 text-xl font-black text-[#d8d8da]">
                          Strong
                        </p>
                      </div>
                    </div>

                    <div className="mt-7 space-y-3">
                      {[
                        {
                          number: "01",
                          label: "Clear business offer",
                          detail: "Visitors understand the value quickly",
                          width: "88%",
                        },
                        {
                          number: "02",
                          label: "Focused call to action",
                          detail: "The next step is visible without searching",
                          width: "74%",
                        },
                        {
                          number: "03",
                          label: "Qualified enquiry form",
                          detail: "The business receives useful context",
                          width: "94%",
                        },
                      ].map((item) => (
                        <div
                          key={item.label}
                          className="workflow-row rounded-2xl p-4"
                        >
                          <div className="flex gap-4">
                            <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.045] text-xs font-black text-[#d8d8da]">
                              {item.number}
                            </span>

                            <div className="min-w-0 flex-1">
                              <div className="flex items-start justify-between gap-3">
                                <div>
                                  <p className="text-sm font-extrabold text-white">
                                    {item.label}
                                  </p>
                                  <p className="mt-1 text-xs leading-5 text-[#83828a]">
                                    {item.detail}
                                  </p>
                                </div>
                                <span className="text-xs font-black text-[#bcbcbc]">
                                  ✓
                                </span>
                              </div>

                              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/[0.055]">
                                <div
                                  className="h-full rounded-full bg-gradient-to-r from-[#4a4959] to-[#d8d8da] shadow-[0_0_18px_rgba(188,188,188,0.24)]"
                                  style={{ width: item.width }}
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_auto]">
                      <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                        <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#83828a]">
                          Business outcome
                        </p>
                        <p className="mt-2 text-base font-extrabold leading-6 text-[#f8fafc]">
                          Fewer lost opportunities and more useful customer
                          conversations.
                        </p>
                      </div>

                      <div className="grid min-w-32 place-items-center rounded-2xl border border-[#bcbcbc]/20 bg-[#bcbcbc]/10 p-5 text-center">
                        <p className="text-3xl font-black text-[#d8d8da]">3×</p>
                        <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#83828a]">
                          Clearer flow
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-5 -left-4 hidden rounded-2xl border border-white/12 bg-[#111b30]/95 p-4 shadow-2xl shadow-black/35 backdrop-blur sm:block lg:-left-8">
                <p className="text-[10px] font-black uppercase tracking-[0.14em] text-[#83828a]">
                  Design principle
                </p>
                <p className="mt-2 max-w-48 text-sm font-bold leading-5 text-[#d8d8da]">
                  Every section earns its place in the customer journey.
                </p>
              </div>
            </div>
          </div>

          <div className="outcome-strip relative">
            <div className="mx-auto grid max-w-7xl px-5 sm:grid-cols-3 sm:px-8 lg:px-10">
              {outcomes.map(([title, description]) => (
                <div
                  key={title}
                  className="outcome-item py-5 sm:px-6 sm:first:pl-0 sm:last:pr-0"
                >
                  <p className="text-sm font-extrabold text-white">{title}</p>
                  <p className="mt-1 text-xs leading-5 text-[#83828a]">
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="services"
          aria-labelledby="services-title"
          className="scroll-mt-24 py-20 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
              <div data-reveal className="reveal reveal-left">
                <p className="section-kicker">What we build</p>
                <h2
                  id="services-title"
                  className="silver-text mt-4 text-3xl font-extrabold tracking-[-0.04em] sm:text-4xl lg:text-5xl"
                >
                  Digital experiences organised around a commercial objective.
                </h2>
              </div>

              <p
                data-reveal
                className="reveal reveal-right max-w-2xl text-base leading-7 text-[#bcbcbc] lg:justify-self-end"
              >
                We do not begin with fashionable effects. We begin with the
                customer problem, the offer, and the action your business needs
                the website to generate—then use design and motion to make that
                journey easier to understand.
              </p>
            </div>

            <div className="mt-12 grid gap-5 lg:grid-cols-3">
              {services.map((service, index) => (
                <article
                  key={service.title}
                  data-reveal
                  data-spotlight-card
                  className={`interactive-card reveal ${revealDelayClasses[index]} group flex min-h-full flex-col rounded-3xl p-6 sm:p-7`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-black tracking-[0.12em] text-[#83828a]">
                      {service.number}
                    </span>
                    <span className="grid size-10 place-items-center rounded-xl border border-white/10 bg-white/[0.035] text-lg text-[#bcbcbc] transition duration-200 group-hover:rotate-6 group-hover:border-[#bcbcbc]/30 group-hover:text-white">
                      {service.icon}
                    </span>
                  </div>

                  <h3 className="mt-9 text-xl font-extrabold tracking-tight text-white">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-[#bcbcbc]">
                    {service.description}
                  </p>

                  <div className="soft-divider mt-7" />

                  <p className="mt-5 text-xs font-semibold leading-5 text-[#83828a]">
                    {service.outcome}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="process"
          aria-labelledby="process-title"
          className="scroll-mt-24 border-y border-white/10 bg-white/[0.018] py-20 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-end">
              <div data-reveal className="reveal reveal-left max-w-2xl">
                <p className="section-kicker">How the work moves</p>
                <h2
                  id="process-title"
                  className="silver-text mt-4 text-3xl font-extrabold tracking-[-0.04em] sm:text-4xl"
                >
                  A practical process with fewer surprises.
                </h2>
              </div>

              <p
                data-reveal
                className="reveal reveal-right max-w-2xl text-base leading-7 text-[#bcbcbc] lg:justify-self-end"
              >
                Strong websites come from clear decisions, not endless design
                rounds. Every stage reduces uncertainty before the next one
                begins.
              </p>
            </div>

            <div className="relative mt-14">
              <div aria-hidden="true" className="process-line hidden lg:block" />

              <ol className="relative grid gap-5 lg:grid-cols-3">
                {processSteps.map((step, index) => (
                  <li
                    key={step.number}
                    data-reveal
                    data-spotlight-card
                    className={`interactive-card reveal ${revealDelayClasses[index]} rounded-3xl p-6 sm:p-7`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="grid size-12 place-items-center rounded-2xl border border-white/12 bg-[#0b162a] text-xs font-black text-[#d8d8da] shadow-lg shadow-black/25">
                        {step.number}
                      </span>
                      <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#4a4959]">
                        Phase
                      </span>
                    </div>

                    <h3 className="mt-7 text-xl font-extrabold text-white">
                      {step.title}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-[#bcbcbc]">
                      {step.description}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section
          id="approach"
          aria-labelledby="approach-title"
          className="scroll-mt-24 py-20 sm:py-24"
        >
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.76fr_1.24fr] lg:items-start lg:px-10">
            <div
              data-reveal
              className="reveal reveal-left max-w-xl lg:sticky lg:top-28"
            >
              <p className="section-kicker">Built for real constraints</p>
              <h2
                id="approach-title"
                className="silver-text mt-4 text-3xl font-extrabold tracking-[-0.04em] sm:text-4xl"
              >
                Professional delivery should feel understandable.
              </h2>
              <p className="mt-5 text-base leading-7 text-[#bcbcbc]">
                You should not need technical expertise to understand where the
                project stands, why a decision was made, or what your team will
                receive at handover.
              </p>

              <div className="mt-8 rounded-3xl border border-white/10 bg-white/[0.035] p-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-black uppercase tracking-[0.14em] text-[#83828a]">
                      Delivery standard
                    </p>
                    <p className="mt-2 text-base font-extrabold text-[#f8fafc]">
                      Clear decisions. Visible progress. No hidden complexity.
                    </p>
                  </div>
                  <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-[#bcbcbc] text-lg font-black text-[#0b162a]">
                    ✓
                  </span>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {trustPoints.map((point, index) => (
                <article
                  key={point.title}
                  data-reveal
                  data-spotlight-card
                  className={`interactive-card reveal ${revealDelayClasses[index]} rounded-3xl p-5 sm:p-6`}
                >
                  <span className="grid size-10 place-items-center rounded-xl border border-[#bcbcbc]/20 bg-[#bcbcbc]/10 text-sm font-black text-[#d8d8da]">
                    ✓
                  </span>
                  <h3 className="mt-7 text-lg font-extrabold text-white">
                    {point.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[#bcbcbc]">
                    {point.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="contact"
          aria-labelledby="contact-title"
          className="scroll-mt-24 border-t border-white/10 bg-white/[0.018] py-20 sm:py-24"
        >
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-start lg:px-10">
            <div
              data-reveal
              className="reveal reveal-left max-w-xl lg:sticky lg:top-28"
            >
              <p className="section-kicker">Start with the problem</p>
              <h2
                id="contact-title"
                className="silver-text mt-4 text-3xl font-extrabold tracking-[-0.04em] sm:text-4xl"
              >
                Let&apos;s understand what your website needs to accomplish.
              </h2>
              <p className="mt-5 text-base leading-7 text-[#bcbcbc]">
                A useful enquiry gives us enough context to suggest a sensible
                next step—not simply send you a generic sales response.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  "Your current business or product context",
                  "The problem your existing website is not solving",
                  "The result you would consider a successful outcome",
                ].map((item, index) => (
                  <div
                    key={item}
                    data-reveal
                    className={`reveal ${revealDelayClasses[index]} flex items-start gap-3`}
                  >
                    <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full border border-[#bcbcbc]/20 bg-[#bcbcbc]/10 text-xs font-black text-[#d8d8da]">
                      ✓
                    </span>
                    <p className="text-sm font-semibold leading-6 text-[#d8d8da]">
                      {item}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-9 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <p className="text-[10px] font-black uppercase tracking-[0.14em] text-[#83828a]">
                    Typical reply
                  </p>
                  <p className="mt-2 text-lg font-black text-white">1–2 days</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <p className="text-[10px] font-black uppercase tracking-[0.14em] text-[#83828a]">
                    First step
                  </p>
                  <p className="mt-2 text-lg font-black text-white">Clear plan</p>
                </div>
              </div>
            </div>

            <div data-reveal className="reveal reveal-right reveal-delay-1">
              <LeadForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-[#0b162a]/88">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-8 text-sm text-[#83828a] sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
          <p>© 2026 NorthPeak Digital. Fictional business demonstration.</p>

          <a
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noreferrer"
            className="nav-link w-fit font-bold text-[#bcbcbc] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#bcbcbc]"
          >
            Built for Digital Heroes Training Task
          </a>
        </div>
      </footer>
    </div>
  );
}