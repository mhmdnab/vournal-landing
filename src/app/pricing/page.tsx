import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { DownloadButton } from "@/components/DownloadButton";
import { APP_STORE_URL, CONTACT_EMAIL, WEB_APP_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pricing — vournal",
  description: "vournal is free. vournal Plus is $9.99 a month, with the first month free.",
};

const FREE = ["40 entries a month", "Recordings up to 1.5 minutes", "Journal, to-dos, calendar and insights", "Your life index: people, places, topics"];
const PLUS = [
  "150 entries a month",
  "Recordings up to 5 minutes",
  "AI that acts on what you say: “paid $24 for lunch” becomes an expense",
  "vournal life on the web: tasks, projects, calendar, money and habits",
  "The AI assistant in vournal life",
];

function Check() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="text-accent mt-0.5 size-[18px] shrink-0">
      <path d="M5 12l5 5L20 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Pricing (redesign 2026-12). The "How to subscribe" text is unchanged: it was written for Paddle's checks. */
export default function PricingPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <section aria-labelledby="price-h" className="flex flex-col items-center gap-12 px-5 pt-12 pb-20 sm:px-10 sm:pt-[72px] sm:pb-24">
          <div className="flex flex-col items-center gap-4 text-center">
            <p className="text-secondary text-xs font-medium tracking-[0.16em] uppercase">Pricing</p>
            <h1 id="price-h" className="font-serif text-[40px] leading-[1.06] font-normal sm:text-[60px]">
              Free to start.
              <br />
              <span className="text-accent italic">Plus when you want more.</span>
            </h1>
            <p className="text-secondary max-w-[560px] text-[17px] leading-relaxed">
              vournal is free to use. vournal Plus adds more room to talk, AI that acts on what you say, and vournal life on the web.
            </p>
          </div>

          <div className="grid w-full max-w-[980px] items-stretch gap-5 md:grid-cols-2">
            <section aria-labelledby="free-h" className="border-hairline bg-card flex flex-col gap-5 rounded-[28px] border-[1.5px] p-8 sm:p-9">
              <div className="flex flex-col gap-1.5">
                <h2 id="free-h" className="font-serif text-[30px] font-normal">
                  Free
                </h2>
                <p className="text-secondary text-[15px]">
                  <span className="font-serif text-ink text-[40px]">$0</span> forever
                </p>
              </div>
              <ul className="flex flex-1 flex-col gap-3 text-[15.5px]">
                {FREE.map((f) => (
                  <li key={f} className="flex gap-3">
                    <Check />
                    {f}
                  </li>
                ))}
              </ul>
              <DownloadButton variant="outline" size="sm" className="h-[50px] w-full" />
            </section>

            <section aria-labelledby="plus-h" className="border-accent bg-card flex flex-col gap-5 rounded-[28px] border-2 p-8 shadow-[0_34px_70px_-32px_rgba(60,52,40,0.26)] sm:p-9">
              <div className="flex flex-col gap-1.5">
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                  <h2 id="plus-h" className="font-serif text-[30px] font-normal">
                    vournal Plus
                  </h2>
                  <span className="bg-accent-tint text-accent-deep rounded-full px-3 py-1 text-[12.5px] font-medium whitespace-nowrap">
                    First month free
                  </span>
                </div>
                <p className="text-secondary text-[15px]">
                  <span className="font-serif text-ink text-[40px]">$9.99</span> a month
                </p>
              </div>
              <ul className="flex flex-1 flex-col gap-3 text-[15.5px]">
                {PLUS.map((f) => (
                  <li key={f} className="flex gap-3">
                    <Check />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href={APP_STORE_URL}
                className="bg-accent-deep text-paper inline-flex h-[50px] items-center justify-center rounded-full text-[15px] font-medium transition-colors hover:bg-[#355a40]"
              >
                Start your free month in the app
              </a>
            </section>
          </div>
        </section>

        <section aria-labelledby="how-sub" className="bg-paper-2 px-5 py-20 sm:px-10 sm:py-[88px]">
          {/* web checkout waits on Paddle's verification (owner 2026-11-23): restore the present-tense web wording once it's open */}
          <div className="mx-auto flex max-w-[980px] flex-col gap-9 text-[15px] leading-relaxed">
            <h2 id="how-sub" className="font-serif text-[32px] font-normal sm:text-[38px]">
              How to subscribe
            </h2>
            <div className="grid gap-x-12 gap-y-8 md:grid-cols-2">
              <div>
                <h3 className="text-ink text-base font-semibold">On iPhone</h3>
                <p className="text-secondary mt-2">
                  In the vournal app (
                  <a href={APP_STORE_URL} className="underline underline-offset-4">
                    App Store
                  </a>
                  ), through Apple In-App Purchase. Apple charges your Apple Account and shows the price in your local currency. A subscription from the
                  app also unlocks vournal life on the web, with the same account.
                </p>
              </div>
              <div>
                <h3 className="text-ink text-base font-semibold">On the web</h3>
                <p className="text-secondary mt-2">
                  At{" "}
                  <a href={WEB_APP_URL} className="underline underline-offset-4">
                    life.vournal.app
                  </a>
                  , with the same account. Subscribing on the web opens soon: web purchases will be sold by Paddle (paddle.com), our reseller and merchant
                  of record, which handles payment, tax and invoices. Until then, subscribe in the iPhone app and Plus works on life.vournal.app too.
                </p>
              </div>
              <div>
                <h3 className="text-ink text-base font-semibold">The free month</h3>
                <p className="text-secondary mt-2">
                  New subscribers get their first month free. In the app, you confirm the subscription with Apple; nothing is charged during the free
                  month, and after it Plus is $9.99 a month (Apple shows it in your local currency) until you cancel. Cancel before the free month ends
                  and you won&apos;t be charged.
                </p>
              </div>
              <div>
                <h3 className="text-ink text-base font-semibold">Cancelling and refunds</h3>
                <p className="text-secondary mt-2">
                  Cancel any time in your iPhone&apos;s Settings, under your Apple Account&apos;s Subscriptions. Plus stays on until the end of the period
                  you&apos;ve paid for. Once web subscriptions open, they&apos;re cancelled from Paddle&apos;s customer portal, linked in every receipt.
                  See the{" "}
                  <Link href="/refunds" className="underline underline-offset-4">
                    refund policy
                  </Link>
                  .
                </p>
              </div>
            </div>
            <p className="text-secondary text-[13px]">
              Prices in US dollars; taxes may apply depending on where you live. Questions:{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="underline underline-offset-4">
                {CONTACT_EMAIL}
              </a>
              . By subscribing you agree to the{" "}
              <Link href="/terms" className="underline underline-offset-4">
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link href="/privacy" className="underline underline-offset-4">
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
