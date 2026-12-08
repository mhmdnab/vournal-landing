import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/site";
import { ProductHuntBadge } from "./ProductHuntBadge";

const COLUMNS: { title: string; links: { href: string; label: string }[] }[] = [
  {
    title: "Product",
    links: [
      { href: "/#how", label: "How it works" },
      { href: "/life", label: "vournal life" },
      { href: "/pricing", label: "Pricing" },
    ],
  },
  {
    title: "Help",
    links: [
      { href: "/support", label: "Support" },
      { href: `mailto:${CONTACT_EMAIL}`, label: CONTACT_EMAIL },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
      { href: "/refunds", label: "Refunds" },
    ],
  },
];

/** The footer (redesign 2026-12): the wordmark and tagline, the Product Hunt badge, the links, the operator line. */
export function SiteFooter() {
  return (
    <footer className="bg-paper-2 mt-auto">
      <div className="mx-auto flex w-full max-w-[1296px] flex-col gap-9 px-5 pt-14 pb-10 sm:px-10 lg:px-[72px]">
        <div className="flex flex-wrap justify-between gap-10">
          <div className="flex max-w-[300px] flex-col gap-2.5">
            <p className="font-serif text-accent text-[28px] leading-none italic">vournal</p>
            <p className="text-secondary text-sm">Just talk. vournal sorts it.</p>
            <ProductHuntBadge className="mt-2" />
          </div>
          <div className="flex flex-wrap gap-14 text-sm">
            {COLUMNS.map((c) => (
              <div key={c.title} className="flex flex-col gap-2.5">
                <p className="text-secondary text-[11px] font-medium tracking-[0.14em] uppercase">{c.title}</p>
                {c.links.map((l) =>
                  l.href.startsWith("mailto:") ? (
                    <a key={l.href} href={l.href} className="text-ink hover:text-accent-deep transition-colors">
                      {l.label}
                    </a>
                  ) : (
                    <Link key={l.href} href={l.href} className="text-ink hover:text-accent-deep transition-colors">
                      {l.label}
                    </Link>
                  ),
                )}
              </div>
            ))}
          </div>
        </div>
        <div className="border-t-[1.5px] border-[#e4ddcf] pt-5 text-[12.5px] leading-relaxed text-secondary">
          <p>{new Date().getFullYear()} vournal. On the iPhone and the web. Made for the way you talk.</p>
          <p className="mt-1">Operated by Mohamad El Naboulsi, Tripoli, Lebanon. Web purchases are sold by Paddle, our reseller and merchant of record.</p>
        </div>
      </div>
    </footer>
  );
}
