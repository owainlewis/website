import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { LINKS } from "@/lib/constants";

const RESOURCES_TITLE = "Blueprint Free Agent Skills | Owain Lewis";
const RESOURCES_DESCRIPTION =
  "The Claude Code and Codex agent skills that power every project I ship. Free on GitHub.";

export const metadata: Metadata = {
  title: RESOURCES_TITLE,
  description: RESOURCES_DESCRIPTION,
  openGraph: {
    title: RESOURCES_TITLE,
    description: RESOURCES_DESCRIPTION,
    url: "/resources",
    siteName: "Owain Lewis",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: RESOURCES_TITLE,
    description: RESOURCES_DESCRIPTION,
  },
};

const SKILLS = [
  {
    command: "/blueprint:spec",
    name: "Spec",
    description:
      "Write an implementation spec when a task has decisions, invariants, or contracts worth reviewing before code is written.",
  },
  {
    command: "/blueprint:design-doc",
    name: "Design Doc",
    description:
      "Lightweight technical design document for ambiguous or consequential architecture decisions before implementation.",
  },
  {
    command: "/blueprint:plan",
    name: "Plan",
    description:
      "Break a spec, brief, or rough request into a portable task list that can be reviewed, dropped into an issue tracker, or delegated.",
  },
  {
    command: "/blueprint:implement",
    name: "Implement",
    description:
      "Execute one scoped change: understand the task, make the smallest complete implementation, test it, verify it, report.",
  },
  {
    command: "/blueprint:tdd",
    name: "TDD",
    description:
      "Test-first variant of implement. Write a failing test, make it pass, then simplify.",
  },
  {
    command: "/blueprint:review",
    name: "Review",
    description:
      "Review a spec or concrete code changes for correctness, security, simplicity, robustness, and real tests.",
  },
  {
    command: "/blueprint:refactor",
    name: "Refactor",
    description:
      "Improve the shape of existing code without changing behavior. Removes duplication, dead code, and unnecessary complexity.",
  },
  {
    command: "/blueprint:browser-verify",
    name: "Browser Verify",
    description:
      "Verify browser-rendered work in a real browser. For HTML, UI, visual docs, presentations, local apps, and any browser-facing change.",
  },
  {
    command: "/blueprint:branch",
    name: "Branch",
    description: "Create a traceable Git branch for the current task.",
  },
  {
    command: "/blueprint:commit",
    name: "Commit",
    description:
      "Stage the intended changes and create one clear conventional commit. Reviews the diff, checks for secrets, explains the why.",
  },
  {
    command: "/blueprint:address-pr-feedback",
    name: "Address PR Feedback",
    description:
      "Fetch GitHub PR review feedback, judge each comment, implement valid fixes, verify, and optionally reply.",
  },
] as const;

export default function ResourcesPage() {
  return (
    <div className="min-h-dvh overflow-x-hidden bg-night text-bone">
      <SiteNav bordered />

      <main className="mx-auto max-w-[920px] px-5 py-14 sm:px-8 sm:py-20">
        {/* Header */}
        <section>
          <h1 className="type-title text-bone">
            Agent skills to build better software with AI.
          </h1>
          <p className="type-lead measure mt-5 text-sage">
            The exact skills I use to spec, build, review, and ship real
            projects. Works with Claude Code, Codex, and Pi.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={LINKS.blueprint}
              target="_blank"
              rel="noopener noreferrer"
              className="type-small inline-flex items-center justify-center rounded-md bg-lime px-5 py-3 font-semibold text-night transition-colors hover:bg-[#dcf780]"
            >
              Get Blueprint on GitHub
            </a>
            <a
              href={LINKS.engineering}
              target="_blank"
              rel="noopener noreferrer"
              className="type-small inline-flex items-center justify-center rounded-md border border-moss-strong px-5 py-3 font-medium text-bone transition-colors hover:border-bone hover:bg-forest"
            >
              Explore 100x Engineering
            </a>
          </div>
        </section>

        {/* Quick Install */}
        <section className="mt-14 rounded-[6px] border border-moss bg-forest p-6 sm:p-8">
          <h2 className="text-xl font-bold tracking-[-0.02em] text-bone">
            Quick install
          </h2>
          <p className="type-small mt-2 text-sage">
            Install with the skills CLI. Works with Claude Code, Codex, Pi, and
            any agent supporting the agent skills spec.
          </p>

          <pre className="mt-5 overflow-x-auto rounded-md border border-moss bg-night p-4 font-mono text-[13px] text-bone">
            <code>npx skills add owainlewis/blueprint</code>
          </pre>
          <p className="mt-3 font-mono text-[12px] text-sage">
            Update later: <code className="text-bone">npx skills update</code>
          </p>

          <div className="mt-6 border-t border-moss pt-6">
            <p className="type-small font-medium text-bone">
              Optional: Chrome DevTools MCP for browser-verify
            </p>
            <p className="type-small mt-1.5 text-sage">
              Add the Chrome DevTools MCP server once if you want your agent to
              verify browser UI:
            </p>
            <div className="mt-4 space-y-2.5">
              <pre className="overflow-x-auto rounded-md border border-moss bg-night p-3.5 font-mono text-[12.5px] text-bone">
                <code>
                  claude mcp add chrome-devtools --scope user npx
                  chrome-devtools-mcp@latest
                </code>
              </pre>
              <pre className="overflow-x-auto rounded-md border border-moss bg-night p-3.5 font-mono text-[12.5px] text-bone">
                <code>
                  codex mcp add chrome-devtools -- npx
                  chrome-devtools-mcp@latest
                </code>
              </pre>
            </div>
          </div>
        </section>

        {/* All 11 Skills */}
        <section className="mt-16">
          <div className="border-t border-moss pt-7">
            <h2 className="text-2xl font-bold tracking-[-0.025em] text-bone sm:text-3xl">
              What&apos;s included
            </h2>
          </div>

          <div className="mt-8 border-t border-moss">
            {SKILLS.map((skill, i) => (
              <div
                key={skill.command}
                className="grid grid-cols-[2.25rem_1fr] gap-4 border-b border-moss py-5"
              >
                <span className="pt-1 font-mono text-xs tabular-nums text-sage">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-[17px] font-bold tracking-[-0.015em] text-bone">
                      {skill.name}
                    </h3>
                    <code className="rounded border border-moss bg-forest px-2 py-0.5 font-mono text-[12px] text-sage">
                      {skill.command}
                    </code>
                  </div>
                  <p className="type-small mt-2 text-sage">
                    {skill.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Next Steps */}
        <section className="mt-16 grid gap-5 sm:grid-cols-2">
          <a
            href={LINKS.engineering}
            target="_blank"
            rel="noopener noreferrer"
            className="grain rounded-[6px] bg-deep-green p-7 transition-opacity hover:opacity-95"
          >
            <p className="type-small font-mono text-bone/75">
              100xengineering.com
            </p>
            <h2 className="mt-2 text-xl font-bold tracking-[-0.02em] text-bone">
              Master agentic engineering.
            </h2>
            <p className="type-small mt-2.5 text-bone/85">
              Hands-on courses, Build Lab repositories, and weekly live
              workshops on Skool.
            </p>
          </a>
          <a
            href={LINKS.gradientWork}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-[6px] border border-moss bg-forest p-7 transition-colors hover:bg-pine"
          >
            <p className="type-small font-mono text-sage">gradientwork.com</p>
            <h2 className="mt-2 text-xl font-bold tracking-[-0.02em] text-bone">
              Get AI built for your business.
            </h2>
            <p className="type-small mt-2.5 text-sage">
              Production AI systems and automated operations designed and
              shipped for your team.
            </p>
          </a>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
