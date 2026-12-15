import Image from "next/image";
import { KitForm } from "@/components/kit-form";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";

const SKILL_POINTS = [
  {
    title: "Spec to plan",
    text: "Turn rough notes into clear, reviewable implementation tasks.",
  },
  {
    title: "Implement and review",
    text: "Make the smallest correct change, then check it with a second pass.",
  },
  {
    title: "TDD and browser verify",
    text: "Use tests and real browser checks when the work needs proof.",
  },
  {
    title: "Git and PR feedback",
    text: "Create branches, commits, and fixes for review comments.",
  },
] as const;

export function LeadMagnetPage({ source }: { source: "YouTube" | "LinkedIn" }) {
  return (
    <div className="min-h-dvh overflow-x-hidden bg-night text-bone">
      <SiteNav bordered />

      <main className="mx-auto max-w-[1080px] px-5 py-14 sm:px-8 sm:py-20">
        <div className="grid min-w-0 gap-12 lg:grid-cols-[1.12fr_0.72fr] lg:items-center lg:gap-16">
          <div className="min-w-0">
            <h1 className="type-title text-bone">
              Agent skills for building better software with AI.
            </h1>
            <p className="type-lead measure mt-5 text-sage">
              Get the exact skills I use to spec, build, review, and ship real
              projects with AI. They work with Claude Code, Codex, and Pi.
            </p>

            <div className="mt-8 max-w-xl">
              <KitForm buttonText="Get the free skills" surface="dark" />
            </div>

            <p className="type-small mt-4 text-sage/80">
              Enter your email for instant access, plus a short weekly note when
              new skills and production builds go live.
            </p>

            <div className="mt-10 grid gap-6 border-t border-moss pt-8 sm:grid-cols-2">
              {SKILL_POINTS.map((point) => (
                <div key={point.title}>
                  <h2 className="text-[16px] font-bold tracking-[-0.01em] text-bone">
                    {point.title}
                  </h2>
                  <p className="type-small mt-1.5 text-sage">{point.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative hidden aspect-square overflow-hidden rounded-[6px] border border-moss bg-forest lg:block">
            <Image
              src="/owain-portrait.jpg"
              alt="Owain Lewis"
              fill
              sizes="(min-width: 1024px) 360px, 90vw"
              className="object-cover object-top"
              priority
            />
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
