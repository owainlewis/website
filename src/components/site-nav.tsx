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
      <div className="mx-auto flex h-18 max-w-[1080px] items-center justify-between gap-3 px-5 sm:gap-4 sm:px-8">
        <Link
          href="/"
          aria-current={activePath === "/" ? "page" : undefined}
          className="inline-flex items-center gap-2.5 whitespace-nowrap text-[15px] font-semibold tracking-[-0.015em] text-bone transition-opacity hover:opacity-80"
        >
          <span>{BRAND.name}</span>
        </Link>

        <div className="flex items-center gap-3 sm:gap-6">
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
                    className="type-small whitespace-nowrap text-sage transition-colors hover:text-bone"
                  >
                    {item.label}
                  </a>
                );
              }
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`type-small whitespace-nowrap transition-colors ${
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
            aria-current={activePath === "/sponsor" ? "page" : undefined}
            className={`type-small hidden whitespace-nowrap transition-colors min-[400px]:inline sm:hidden ${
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
            className="type-small inline-flex items-center justify-center whitespace-nowrap rounded-md bg-bone px-3 py-2 font-semibold text-night transition-colors hover:bg-lime sm:px-3.5"
          >
            100x Engineering
          </a>
        </div>
      </div>
    </nav>
  );
}
