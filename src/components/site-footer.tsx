import Link from "next/link";
import { BRAND, LINKS } from "@/lib/constants";

const FOOTER_LINKS = [
  { label: "100x Engineering", href: LINKS.engineering, external: true },
  { label: "Start free", href: LINKS.start, external: true },
  { label: "YouTube", href: LINKS.youtube, external: true },
  { label: "LinkedIn", href: LINKS.linkedin, external: true },
  { label: "Instagram", href: LINKS.instagram, external: true },
  { label: "GitHub", href: LINKS.github, external: true },
  { label: "Sponsor", href: "/sponsor", external: false },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-moss bg-night text-sage">
      <div className="mx-auto max-w-[1080px] px-5 py-10 sm:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px]">
            <Link href="/" className="font-semibold text-bone">
              {BRAND.name}
            </Link>
            <span aria-hidden="true" className="text-moss-strong">
              ·
            </span>
            <a
              href={LINKS.engineering}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sage transition-colors hover:text-bone"
            >
              {BRAND.domain}
            </a>
          </div>

          <div className="type-small flex flex-wrap items-center gap-x-5 gap-y-2">
            {FOOTER_LINKS.map((item) =>
              item.external ? (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-bone"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  className="transition-colors hover:text-bone"
                >
                  {item.label}
                </Link>
              ),
            )}
          </div>
        </div>

        <div className="type-small mt-8 flex flex-col gap-1 border-t border-moss pt-6 text-sage/75 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {BRAND.name}
          </p>
          <p>{BRAND.personalDomain}</p>
        </div>
      </div>
    </footer>
  );
}
