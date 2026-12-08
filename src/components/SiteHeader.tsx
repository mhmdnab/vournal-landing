import Link from "next/link";
import { DownloadButton } from "./DownloadButton";

const NAV = [
  { href: "/#how", label: "How it works" },
  { href: "/life", label: "vournal life" },
  { href: "/pricing", label: "Pricing" },
  { href: "/support", label: "Support" },
];

/** The site's top bar (redesign 2026-12): the wordmark, the pages, and the download button. */
export function SiteHeader() {
  return (
    <header className="mx-auto flex h-[76px] w-full max-w-[1296px] items-center gap-7 px-5 sm:px-10 lg:px-[72px]">
      <Link href="/" className="font-serif text-accent text-[28px] leading-none italic">
        vournal
      </Link>
      <span className="flex-1" />
      <nav aria-label="Site" className="hidden items-center gap-7 text-[14.5px] md:flex">
        {NAV.map((n) => (
          <Link key={n.href} href={n.href} className="text-ink hover:text-accent-deep transition-colors">
            {n.label}
          </Link>
        ))}
      </nav>
      <DownloadButton size="sm" compact />
    </header>
  );
}
