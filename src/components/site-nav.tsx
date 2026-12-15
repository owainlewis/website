import Link from "next/link";
import { BRAND, LINKS } from "@/lib/constants";

const NAV_ITEMS = [
  { label: "Start free", href: LINKS.start, external: true },
  { label: "YouTube", href: LINKS.youtube, external: true },
  { label: "Sponsor", href: "/sponsor", external: false },
] as const;

export function SiteNav({
  activePath,
  bordered = false,
}: {
  activePath?: string;
  bordered?: boolean;
}) {
  return (
    <nav
      className={`relative z-20 ${bordered ? "border-b border-moss" : ""}`}
      aria-label="Primary"
    >
      <div className="mx-auto flex h-18 max-w-[1080px] items-center justify-between gap-4 px-5 sm:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 text-[15px] font-semibold tracking-[-0.015em] text-bone transition-opacity hover:opacity-80"
        >
          <span>{BRAND.name}</span>
        </Link>

        <div className="flex items-center gap-6">
          <div className="hidden items-center gap-6 sm:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activePath === item.href;
              if (item.external) {
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="type-small text-sage transition-colors hover:text-bone"
                  >
                    {item.label}
                  </a>
                );
              }
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`type-small transition-colors ${
                    isActive
                      ? "font-medium text-bone"
                      : "text-sage hover:text-bone"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <Link
            href="/sponsor"
            className={`type-small transition-colors sm:hidden ${
              activePath === "/sponsor"
                ? "font-medium text-bone"
                : "text-sage hover:text-bone"
            }`}
          >
            Sponsor
          </Link>

          <a
            href={LINKS.engineering}
            target="_blank"
            rel="noopener noreferrer"
            className="type-small inline-flex items-center justify-center rounded-md bg-bone px-3.5 py-2 font-semibold text-night transition-colors hover:bg-lime"
          >
            100x Engineering
          </a>
        </div>
      </div>
    </nav>
  );
}
