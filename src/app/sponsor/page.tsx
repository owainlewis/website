import type { Metadata } from "next";
import Image from "next/image";
import { CopyEmailButton } from "@/components/copy-email-button";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { TrustedLogos } from "@/components/trusted-logos";
import {
  CHANNEL_STATS,
  CONTACT,
  FEATURED_VIDEOS,
  LINKS,
} from "@/lib/constants";

const SPONSOR_TITLE = "Sponsor YouTube | Owain Lewis";
const SPONSOR_DESCRIPTION =
  "Partner with Owain Lewis on YouTube to reach working software engineers, technical founders, and AI builders through real production builds.";

export const metadata: Metadata = {
  title: SPONSOR_TITLE,
  description: SPONSOR_DESCRIPTION,
  openGraph: {
    title: SPONSOR_TITLE,
    description: SPONSOR_DESCRIPTION,
    url: "/sponsor",
    siteName: "Owain Lewis",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SPONSOR_TITLE,
    description: SPONSOR_DESCRIPTION,
  },
};

const FORMATS = [
  {
    tag: "Flagship",
    title: "Dedicated build integration",
    description:
      "Your tool, API, or platform becomes part of a real production system built live on camera, with runnable code and companion resources.",
    details: [
      "Full walkthrough built on real engineering work",
      "Top description link and pinned comment",
      "Hands-on testing before filming so the demo is genuine",
    ],
    featured: true,
  },
  {
    tag: "60 to 90 seconds",
    title: "Mid-roll technical integration",
    description:
      "A clear, direct demonstration inside a scheduled long-form YouTube build. No hype script, just what the product does and why engineers use it.",
    details: [
      "Integrated naturally at a relevant point in the build",
      "Screen-recorded walkthrough of the product",
      "Tracked link in the video description and pinned comment",
    ],
    featured: false,
  },
  {
    tag: "Optional add-on",
    title: "Multi-channel package",
    description:
      "Extend a YouTube build across the rest of the weekly distribution loop so technical buyers see the tool in more than one place.",
    details: [
      "Companion breakdown shared with the developer community",
      "Companion short-form breakdown on LinkedIn and Instagram",
      "Consistent technical framing across every channel",
    ],
    featured: false,
  },
] as const;

export default function SponsorPage() {
  return (
    <div className="min-h-dvh overflow-x-hidden bg-night text-bone">
      <SiteNav activePath="/sponsor" bordered />

      <main>
        {/* Header */}
        <section className="mx-auto max-w-[1080px] px-5 pb-16 pt-14 sm:px-8 sm:pb-24 sm:pt-20">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-14">
            <div>
              <h1 className="type-display text-bone">
                Sponsor a live build.
              </h1>
              <p className="type-lead measure mt-6 text-sage">
                Reach working software engineers, technical founders, and AI
                builders who watch long-form production builds with Claude Code,
                Codex, and real agent stacks.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <a
                  href={CONTACT.sponsorMailto}
                  className="type-small inline-flex items-center justify-center rounded-md bg-lime px-5 py-3 font-semibold text-night transition-colors hover:bg-[#dcf780]"
                >
                  Email about sponsorships
                </a>
                <CopyEmailButton email={CONTACT.sponsorEmail} />
              </div>
            </div>

            <div className="relative aspect-[16/10] overflow-hidden rounded-[6px] border border-moss bg-forest">
              <Image
                src="/workspace.jpg"
                alt="Owain Lewis filming at his studio desk"
                fill
                sizes="(min-width: 1024px) 42vw, 94vw"
                className="object-cover"
                preload
              />
            </div>
          </div>
        </section>

        <TrustedLogos surface="dark" />

        {/* 01: Audience and Reach */}
        <section className="mx-auto max-w-[1080px] px-5 py-20 sm:px-8 sm:py-24">
          <div className="grid gap-4 border-t border-moss pt-7 md:grid-cols-2 md:items-end md:gap-16">
            <h2 className="type-title text-bone">Audience and reach</h2>
            <p className="type-body text-sage">
              A focused, high-intent developer audience. Videos outperform
              channel size because viewers come for real engineering depth
              rather than daily AI news.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CHANNEL_STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-[6px] border border-moss bg-forest p-6"
              >
                <p className="text-3xl font-bold tracking-[-0.03em] tabular-nums text-bone sm:text-4xl">
                  {stat.value}
                </p>
                <p className="type-small mt-2 font-medium text-bone">
                  {stat.label}
                </p>
                <p className="type-small mt-2 text-sage">{stat.note}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-8 border-t border-moss pt-8 md:grid-cols-2 md:gap-14">
            <div>
              <h3 className="text-xl font-bold tracking-[-0.02em] text-bone">
                Who watches
              </h3>
              <ul className="type-body mt-4 space-y-2.5 text-sage">
                <li>
                  Working software engineers using Claude Code, Codex, and
                  agent workflows in production.
                </li>
                <li>
                  Technical founders and small-team engineering leads evaluating
                  AI developer tooling and infrastructure.
                </li>
                <li>
                  AI freelancers and agency builders choosing stacks for client
                  deployments.
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-bold tracking-[-0.02em] text-bone">
                Recent flagship builds
              </h3>
              <div className="mt-4 border-t border-moss">
                {FEATURED_VIDEOS.map((video) => (
                  <a
                    key={video.href}
                    href={video.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-baseline justify-between gap-4 border-b border-moss py-3.5 transition-colors hover:text-bone"
                  >
                    <span className="type-small font-medium text-bone group-hover:underline group-hover:underline-offset-4">
                      {video.title}
                    </span>
                    <span className="type-small shrink-0 font-mono tabular-nums text-sage">
                      {video.views}
                    </span>
                  </a>
                ))}
              </div>
              <p className="type-small mt-4 text-sage">
                See the full channel at{" "}
                <a
                  href={LINKS.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-bone underline decoration-moss-strong underline-offset-4 transition-colors hover:decoration-bone"
                >
                  youtube.com/@owainlewis
                </a>
                .
              </p>
            </div>
          </div>
        </section>

        {/* 02: Partnership Formats */}
        <section className="mx-auto max-w-[1080px] px-5 pb-20 sm:px-8 sm:pb-24">
          <div className="grid gap-4 border-t border-moss pt-7 md:grid-cols-2 md:items-end md:gap-16">
            <h2 className="type-title text-bone">Partnership formats</h2>
            <p className="type-body text-sage">
              Simple formats built around real product demonstrations. Limited
              slots each month so every integration gets proper technical depth.
            </p>
          </div>

          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {FORMATS.map((format) => (
              <div
                key={format.title}
                className={`flex flex-col justify-between rounded-[6px] p-7 ${
                  format.featured
                    ? "grain bg-deep-green text-bone"
                    : "border border-moss bg-forest text-bone"
                }`}
              >
                <div>
                  <p
                    className={`type-small font-mono ${
                      format.featured ? "text-bone/75" : "text-sage"
                    }`}
                  >
                    {format.tag}
                  </p>
                  <h3 className="mt-3 text-2xl font-bold tracking-[-0.025em] text-bone">
                    {format.title}
                  </h3>
                  <p
                    className={`type-small mt-3 ${
                      format.featured ? "text-bone/85" : "text-sage"
                    }`}
                  >
                    {format.description}
                  </p>

                  <ul
                    className={`type-small mt-6 space-y-2.5 border-t pt-5 ${
                      format.featured
                        ? "border-bone/20 text-bone/85"
                        : "border-moss text-sage"
                    }`}
                  >
                    {format.details.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 03: Fit and Editorial Standards */}
        <section className="mx-auto max-w-[1080px] px-5 pb-20 sm:px-8 sm:pb-24">
          <div className="grid gap-4 border-t border-moss pt-7 md:grid-cols-2 md:items-end md:gap-16">
            <h2 className="type-title text-bone">Fit and standards</h2>
            <p className="type-body text-sage">
              Viewers trust the channel because I only show tools I have tested
              hands-on and would actually run in my own work.
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2 md:gap-14">
            <div className="border-t border-moss pt-6">
              <h3 className="text-xl font-bold tracking-[-0.02em] text-bone">
                Strong fit
              </h3>
              <p className="type-body mt-3 text-sage">
                Developer tools, coding agents, sandboxes, cloud infrastructure,
                model APIs, evals, observability, databases, and technical B2B
                software built for engineers.
              </p>
            </div>
            <div className="border-t border-moss pt-6">
              <h3 className="text-xl font-bold tracking-[-0.02em] text-bone">
                Not a fit
              </h3>
              <p className="type-body mt-3 text-sage">
                Crypto, generic prompt packs, unverified claims, or products
                that cannot be tested live in a real engineering workflow before
                filming.
              </p>
            </div>
          </div>
        </section>

        {/* 04: Inquiry CTA (Warm Paper band) */}
        <section className="border-t border-ivory-rule bg-ivory text-ink">
          <div className="mx-auto max-w-[1080px] px-5 py-20 sm:px-8 sm:py-24">
            <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-16">
              <div>
                <h2 className="type-title text-ink">
                  Check upcoming sponsorship slots.
                </h2>
                <p className="type-lead mt-5 text-stone">
                  Send a short note with your product URL, target timing, and
                  preferred format. I reply directly with current availability
                  and rates.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <a
                    href={CONTACT.sponsorMailto}
                    className="type-small inline-flex items-center justify-center rounded-md bg-deep-green px-6 py-3.5 font-semibold text-bone transition-colors hover:bg-deep-green-hover"
                  >
                    Email {CONTACT.sponsorEmail}
                  </a>
                </div>
              </div>

              <div className="rounded-[6px] border border-ivory-rule bg-paper-surface p-7">
                <p className="type-small font-semibold text-ink">
                  Helpful to include
                </p>
                <ul className="type-small mt-4 space-y-3 text-stone">
                  <li>1. Product link and what engineers use it for</li>
                  <li>2. Preferred format (dedicated build, mid-roll, or pack)</li>
                  <li>3. Target launch window or month</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
