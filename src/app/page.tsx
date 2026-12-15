import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { TrustedLogos } from "@/components/trusted-logos";
import { BRAND, LINKS } from "@/lib/constants";

const WORK_ROWS = [
  {
    label: "Membership",
    title: "100x Engineering",
    description:
      "Courses, Build Lab repositories, and weekly live workshops for developers mastering AI coding agents.",
    cta: "100xengineering.com",
    href: LINKS.engineering,
    external: true,
  },
  {
    label: "Free",
    title: "Free courses & developer community",
    description:
      "Get access to free courses, code from my videos, and my free developer community.",
    cta: "100xengineering.com/start",
    href: LINKS.start,
    external: true,
  },
  {
    label: "YouTube",
    title: "Weekly live builds",
    description:
      "Long-form walkthroughs building real production software and AI systems with coding agents.",
    cta: "youtube.com/@owainlewis",
    href: LINKS.youtube,
    external: true,
  },
  {
    label: "Agency",
    title: "Gradient Work",
    description:
      "Done-for-you AI systems and production software designed, built, and shipped for businesses.",
    cta: "gradientwork.com",
    href: LINKS.gradientWork,
    external: true,
  },
  {
    label: "Partnerships",
    title: "Sponsor YouTube",
    description:
      "Feature your developer tool, model, or AI platform inside a live production build.",
    cta: "Sponsorship details",
    href: "/sponsor",
    external: false,
  },
] as const;

export default function HomePage() {
  return (
    <div className="relative min-h-dvh overflow-x-hidden bg-night text-bone">
      <header className="absolute inset-x-0 top-0 z-20">
        <SiteNav activePath="/" />
      </header>

      <main>
        {/* Hero */}
        <section className="grain relative min-h-[min(74svh,620px)] overflow-hidden bg-black pt-18">
          <video
            className="absolute inset-0 h-full w-full object-cover opacity-70"
            src="/hero-bg.mp4"
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,12,10,0.92)_0%,rgba(7,12,10,0.72)_50%,rgba(7,12,10,0.24)_100%)]"
            aria-hidden="true"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-24 bg-[linear-gradient(to_top,rgba(7,12,10,1),rgba(7,12,10,0))]"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto flex min-h-[calc(min(74svh,620px)-4.5rem)] max-w-[1080px] items-center px-5 pb-14 pt-8 sm:px-8 sm:pb-16 sm:pt-10">
            <div className="max-w-[40rem]">
              <h1 className="type-display text-bone">
                <span className="block">One person.</span>
                <span className="block">100x systems.</span>
              </h1>

              <p className="type-lead measure mt-6 text-bone/85">
                {BRAND.tagline}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <a
                  href={LINKS.start}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="type-small inline-flex items-center justify-center gap-2 rounded-md bg-lime px-5 py-3 font-semibold text-night transition-colors hover:bg-[#dcf780]"
                >
                  <span>Start for free</span>
                  <span aria-hidden="true">&rarr;</span>
                </a>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                  <a
                    href={LINKS.engineering}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="type-small font-medium text-bone/85 underline decoration-moss-strong underline-offset-4 transition-colors hover:text-bone hover:decoration-bone"
                  >
                    Join 100x Engineering
                  </a>

                  <a
                    href={LINKS.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="type-small font-medium text-bone/85 underline decoration-moss-strong underline-offset-4 transition-colors hover:text-bone hover:decoration-bone"
                  >
                    Watch YouTube
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <TrustedLogos surface="ivory" />

        {/* Where to find my work */}
        <section
          id="work"
          className="bg-ivory text-ink"
        >
          <div className="mx-auto max-w-[1080px] px-5 py-16 sm:px-8 sm:py-24">
            <div className="grid gap-4 md:grid-cols-2 md:items-end md:gap-16">
              <h2 className="type-title text-ink">Where to find my work.</h2>
              <p className="type-body text-stone">
                Everything I teach comes from real production software and AI
                systems I build and run every day.
              </p>
            </div>

            <div className="mt-10 border-t border-ivory-rule">
              {WORK_ROWS.map((row) => {
                const rowClassName =
                  "group grid gap-3 border-b border-ivory-rule py-6 transition-colors hover:bg-paper-surface sm:px-4 md:grid-cols-[9rem_1fr_auto] md:items-baseline md:gap-8";

                const inner = (
                  <>
                    <span className="type-small font-medium text-stone-muted">
                      {row.label}
                    </span>

                    <div className="min-w-0">
                      <h3 className="text-xl font-bold tracking-[-0.02em] text-ink">
                        {row.title}
                      </h3>
                      <p className="type-small mt-1.5 max-w-[42rem] text-stone">
                        {row.description}
                      </p>
                    </div>

                    <span className="type-small inline-flex items-center gap-1.5 font-medium text-deep-green md:justify-end">
                      <span>{row.cta}</span>
                      <span
                        className="transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      >
                        {row.external ? "↗" : "→"}
                      </span>
                    </span>
                  </>
                );

                return row.external ? (
                  <a
                    key={row.title}
                    href={row.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={rowClassName}
                  >
                    {inner}
                  </a>
                ) : (
                  <Link key={row.title} href={row.href} className={rowClassName}>
                    {inner}
                  </Link>
                );
              })}
            </div>

            <p className="type-small mt-8 text-stone">
              Open-source tools I build and use:{" "}
              <a
                href={LINKS.machinist}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-ink underline decoration-ivory-rule-strong underline-offset-4 transition-colors hover:decoration-ink"
              >
                Machinist
              </a>
              ,{" "}
              <Link
                href="/resources"
                className="font-medium text-ink underline decoration-ivory-rule-strong underline-offset-4 transition-colors hover:decoration-ink"
              >
                Blueprint agent skills
              </Link>
              , and{" "}
              <a
                href={LINKS.airtime}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-ink underline decoration-ivory-rule-strong underline-offset-4 transition-colors hover:decoration-ink"
              >
                Airtime
              </a>
              .
            </p>
          </div>
        </section>

        {/* About & Free Start CTA */}
        <section
          id="about"
          className="border-t border-ivory-rule bg-paper-surface text-ink"
        >
          <div className="mx-auto max-w-[1080px] px-5 py-16 sm:px-8 sm:py-24">
            <div className="grid gap-12 lg:grid-cols-[0.62fr_1fr] lg:items-center lg:gap-16">
              <div className="relative aspect-square max-w-[340px] overflow-hidden rounded-[6px] border border-ivory-rule bg-ivory">
                <Image
                  src="/owain-portrait.jpg"
                  alt="Owain Lewis"
                  fill
                  sizes="(min-width: 1024px) 340px, 85vw"
                  className="object-cover object-top"
                />
              </div>

              <div className="max-w-xl">
                <h2 className="type-title text-ink">Hi, I&apos;m Owain</h2>
                <p className="type-body mt-5 text-stone">
                  I&apos;ve spent 20 years in software engineering, including
                  Principal Engineer and Director of Engineering roles at Oracle
                  and work at the BBC, and have worked with engineers from
                  Microsoft, Amazon, Netflix, and Google.
                </p>
                <p className="type-body mt-3 text-stone">
                  Today I run a one-person AI business and teach builders
                  through{" "}
                  <a
                    href={LINKS.engineering}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-ink underline decoration-ivory-rule-strong underline-offset-4 transition-colors hover:decoration-ink"
                  >
                    100x Engineering
                  </a>
                  . Start with free courses, video code, and my free developer
                  community.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
                  <a
                    href={LINKS.start}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="type-small inline-flex items-center justify-center gap-2 rounded-md bg-deep-green px-6 py-3.5 font-semibold text-bone transition-colors hover:bg-deep-green-hover"
                  >
                    <span>Start for free</span>
                    <span aria-hidden="true">&rarr;</span>
                  </a>

                  <a
                    href={LINKS.engineering}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="type-small font-medium text-ink underline decoration-ivory-rule-strong underline-offset-4 transition-colors hover:decoration-ink"
                  >
                    Visit 100xengineering.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
