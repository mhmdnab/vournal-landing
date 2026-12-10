import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { DownloadButton } from "@/components/DownloadButton";
import { FaqItem } from "@/components/FaqItem";
import { BrowserShot } from "@/components/BrowserShot";
import { Phone, type PhoneName } from "@/components/Phone";
import { ProductHuntBadge } from "@/components/ProductHuntBadge";
import { CONTACT_EMAIL } from "@/lib/site";

/**
 * The landing page (redesign 2026-12, canvas https://claude.ai/artifact/Pptyhxujs118hFZ77vpSiW, hero option A).
 * Its first job is the download; then what vournal is; then Plus and vournal life. Every phone is cropped
 * exactly from the 1.2.1 App Store screenshots, flat and upright.
 */
export default function LandingPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <HowItWorks />
        <LifeThread />
        <Plus />
        <OnTheWeb />
        <Pricing />
        <Faq />
        <BottomCta />
      </main>
      <SiteFooter />
    </>
  );
}

const wrap = "mx-auto w-full max-w-[1296px] px-5 sm:px-10 lg:px-[72px]";
const eyebrow = "text-secondary text-xs font-medium tracking-[0.16em] uppercase";
const h2 = "font-serif text-[34px] leading-[1.1] font-normal sm:text-[46px]";

/** Two-line headline: ink, then sage italic (the brand's hook). */
function Hook({ first, second, className = "" }: { first: string; second: string; className?: string }) {
  return (
    <>
      {first}
      <br />
      <span className={`text-accent italic ${className}`}>{second}</span>
    </>
  );
}

/* ---------------------------------------------------------------- Hero ---- */

function Hero() {
  return (
    <section aria-label="vournal" className={`${wrap} flex flex-col items-center gap-12 pt-5 pb-20 lg:flex-row lg:pt-12 lg:pb-24`}>
      <div className="flex flex-col items-center gap-6 text-center lg:flex-1 lg:items-start lg:text-start">
        <p className={eyebrow}>A voice journal for iPhone</p>
        <h1 className="font-serif text-[42px] leading-[1.06] font-normal tracking-[-0.015em] sm:text-[56px]">
          <Hook first="The journal that" second="remembers your life." />
        </h1>
        <p className="text-secondary max-w-[480px] text-base leading-relaxed sm:text-lg">
          Talk for a minute a day. vournal writes your journal, pulls out your to-dos, puts plans on your calendar, and remembers the people and places in
          your life.
        </p>
        <div className="mt-1.5 flex w-full flex-col items-center gap-4 sm:w-auto sm:flex-row">
          <DownloadButton className="w-full sm:w-auto" />
          <span className="text-secondary text-sm">Free on iPhone</span>
        </div>
        <ProductHuntBadge className="mt-1" />
      </div>
      <div className="flex min-h-[600px] items-end justify-center lg:flex-1">
        <Phone name="calendar" width={210} className="relative z-[1] mb-[18px] -mr-[70px] hidden sm:block" />
        <Phone name="life" width={250} preload className="relative z-[2] mb-16" />
        <Phone name="insights" width={210} className="relative z-[1] mb-[18px] -ml-[70px] hidden sm:block" />
      </div>
    </section>
  );
}

/* ---------------------------------------------------------- HowItWorks ---- */

const STEPS: { phone: PhoneName; title: string; body: string }[] = [
  { phone: "record", title: "Talk for a minute.", body: "Tap and say how your day went. English, Arabic, Lebanese dialect, or all three in one breath." },
  { phone: "review", title: "Check what it heard.", body: "Your words come back as a journal entry, with the to-dos, people and topics already pulled out." },
  { phone: "streak", title: "It’s kept, and sorted.", body: "The entry goes in your journal, the to-dos in your list, the plans on your calendar. No typing, no setup." },
];

function HowItWorks() {
  return (
    <section id="how" aria-labelledby="how-h" className="bg-paper-2 scroll-mt-4 py-16 sm:py-24">
      <div className={`${wrap} flex flex-col gap-10 sm:gap-14`}>
        <div className="flex flex-col gap-3 sm:items-center sm:text-center">
          <p className={eyebrow}>How it works</p>
          <h2 id="how-h" className={h2}>
            <Hook first="Just talk." second="vournal sorts it." />
          </h2>
        </div>
        {/* a phone scrolls the steps sideways; wider screens lay them in a row */}
        <ol className="-mx-5 flex snap-x gap-5 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-10 sm:overflow-visible sm:px-0">
          {STEPS.map((s, i) => (
            <li key={s.phone} className="flex w-[220px] shrink-0 snap-start flex-col gap-5 sm:w-auto sm:items-center sm:gap-7 sm:text-center">
              <Phone name={s.phone} width={250} className="hidden lg:block" />
              <Phone name={s.phone} width={200} className="lg:hidden" />
              <div className="flex max-w-[320px] flex-col gap-2">
                <span className="font-serif text-accent text-xl">{i + 1}</span>
                <h3 className="font-serif text-[22px] font-normal sm:text-[26px]">{s.title}</h3>
                <p className="text-secondary text-[15.5px] leading-relaxed">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------- LifeThread ---- */

function LifeThread() {
  const tags = ["People", "Places", "Topics", "Moods"];
  const moments = [
    { d: "Nov 10", t: "“Lunch with Sara, then the gym.”" },
    { d: "Oct 2", t: "“Long call with Sara about the move.”" },
    { d: "Aug 18", t: "“Sara’s birthday dinner. Good night.”" },
  ];
  return (
    <section aria-labelledby="thread-h" className={`${wrap} flex flex-col gap-12 py-20 lg:flex-row lg:items-center lg:gap-[72px] lg:py-28`}>
      <div className="flex flex-col gap-[18px] lg:flex-1">
        <p className={eyebrow}>The life index</p>
        <h2 id="thread-h" className={h2}>
          <Hook first="Your life," second="threaded." />
        </h2>
        <p className="text-secondary text-[17px] leading-relaxed">
          Every person, place and topic you mention becomes a thread you can open: every moment it came up, and how you felt over time. A memory that
          builds itself, from your own words. Nothing to tag, ever.
        </p>
        <ul className="flex flex-wrap gap-2">
          {tags.map((t) => (
            <li key={t} className="bg-accent-tint text-accent-deep rounded-full px-3.5 py-1.5 text-[13.5px]">
              {t}
            </li>
          ))}
        </ul>
      </div>
      <figure className="border-hairline bg-card flex flex-col gap-[18px] rounded-[30px] border-[1.5px] p-6 shadow-[0_34px_70px_-32px_rgba(60,52,40,0.26)] sm:p-8 lg:flex-1">
        <figcaption className="flex items-baseline justify-between">
          <span className="font-serif text-[30px]">Sara</span>
          <span className="text-secondary text-[13px]">12 moments · Aug to Nov</span>
        </figcaption>
        <svg viewBox="0 0 400 110" role="img" aria-label="How you felt about Sara over time: mostly good, and rising" className="h-auto w-full">
          <path d="M10 70 L70 84 L130 66 L190 48 L250 62 L310 40 L390 22" fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          {[
            [10, 70, "var(--muted)"],
            [70, 84, "var(--faint)"],
            [130, 66, "var(--muted)"],
            [190, 48, "var(--accent)"],
            [250, 62, "var(--muted)"],
            [310, 40, "var(--accent)"],
          ].map(([x, y, c]) => (
            <circle key={`${x}`} cx={x} cy={y} r="5" fill={c as string} />
          ))}
          <circle cx="390" cy="22" r="6" fill="var(--accent-deep)" />
        </svg>
        <ul className="border-t-[1.5px] border-[#f0ebe1] pt-[18px] text-[15px]">
          {moments.map((m) => (
            <li key={m.d} className="flex gap-3.5 py-[7px]">
              <span className="text-secondary w-[60px] shrink-0">{m.d}</span>
              <span className="font-serif italic">{m.t}</span>
            </li>
          ))}
        </ul>
      </figure>
    </section>
  );
}

/* ---------------------------------------------------------------- Plus ---- */

function Plus() {
  const perks = [
    "150 entries a month, recordings up to 5 minutes",
    "AI that acts on what you say",
    "Ask vournal: “how has my week been?”",
    "vournal life, your whole life on the web",
  ];
  return (
    <section aria-labelledby="plus-h" className="bg-ink text-paper py-20 lg:py-[104px]">
      <div className={`${wrap} flex flex-col-reverse items-center gap-14 lg:flex-row lg:gap-[72px]`}>
        <div className="flex justify-center gap-6">
          <Phone name="actions" width={250} className="hidden sm:block" />
          <Phone name="ask" width={250} className="hidden sm:block sm:mt-16" />
          <Phone name="actions" width={230} className="sm:hidden" />
        </div>
        <div className="flex flex-col gap-5 lg:flex-1">
          <span className="text-mint self-start rounded-full border border-[#4a4640] px-3.5 py-1.5 text-[13px] font-medium">vournal Plus</span>
          <h2 id="plus-h" className={h2}>
            “Paid $24 for lunch”
            <br />
            <span className="text-mint italic">becomes an expense.</span>
          </h2>
          <p className="text-night-2 text-[17px] leading-relaxed">
            With Plus, vournal acts on what you say: it logs spending, starts projects, checks off habits. Every action waits for your OK, and every one
            can be undone. And you can ask it about your life, in plain words.
          </p>
          <ul className="mt-2 flex flex-col gap-3 text-[15.5px]">
            {perks.map((p) => (
              <li key={p} className="flex items-center gap-3">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--mint)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="shrink-0">
                  <path d="M5 12l5 5L20 7" />
                </svg>
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------- OnTheWeb ---- */

function OnTheWeb() {
  return (
    <section id="life" aria-labelledby="life-h" className={`${wrap} flex flex-col items-center gap-12 py-20 text-center lg:py-28`}>
      <div className="flex max-w-[640px] flex-col items-center gap-4">
        <p className={eyebrow}>vournal life · on the web</p>
        <h2 id="life-h" className={h2}>
          <Hook first="Say it on your phone." second="Run it from your desk." />
        </h2>
        <p className="text-secondary text-[17px] leading-relaxed">
          What you say in the app lands in vournal life: your day, tasks, calendar, money and habits on one calm dashboard. Same account, always in sync.
        </p>
        <Link href="/life" className="text-accent-deep text-[15px] font-medium hover:underline">
          See vournal life →
        </Link>
      </div>
      <div className="w-full max-w-[1080px]">
        <BrowserShot src="/life/dashboard-2026-12.jpg" alt="The vournal life dashboard: today, up next, and your plan, money and life" />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- Pricing ---- */

function Pricing() {
  return (
    <section id="pricing" aria-labelledby="price-h" className="bg-paper-2 py-20 lg:py-24">
      <div className="mx-auto flex w-full max-w-[960px] flex-col gap-10 px-5 sm:px-10">
        <h2 id="price-h" className={`${h2} text-center`}>
          Free to start.
        </h2>
        <div className="grid gap-5 md:grid-cols-2">
          <div className="border-hairline bg-card flex flex-col gap-3.5 rounded-[26px] border-[1.5px] p-8">
            <h3 className="font-serif text-[28px] font-normal">Free</h3>
            <p className="text-secondary text-[15px]">$0, forever</p>
            <p className="text-[15.5px] leading-relaxed">40 entries a month, recordings up to 1.5 minutes. Journal, to-dos, calendar and insights.</p>
          </div>
          <div className="border-accent bg-card flex flex-col gap-3.5 rounded-[26px] border-2 p-8">
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
              <h3 className="font-serif text-[28px] font-normal">vournal Plus</h3>
              <span className="bg-accent-tint text-accent-deep rounded-full px-2.5 py-1 text-[12.5px] font-medium whitespace-nowrap">First month free</span>
            </div>
            <p className="text-secondary text-[15px]">$9.99 a month</p>
            <p className="text-[15.5px] leading-relaxed">
              150 entries a month, recordings up to 5 minutes, AI that acts on what you say, and vournal life on the web.
            </p>
          </div>
        </div>
        <Link href="/pricing" className="text-accent-deep self-center text-[14.5px] font-medium hover:underline">
          Pricing, cancelling and refunds →
        </Link>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- Faq ---- */

function Faq() {
  const qs = [
    {
      q: "How is this different from a chatbot?",
      a: "A chatbot is a conversation that resets — you drive it, and it forgets. vournal is a memory: talk once and it builds a private, structured record of your life — your journal, your people, your moods over time — that gets richer with no prompting.",
    },
    {
      q: "Is my journal private?",
      a: "Your recordings and entries are yours. See our Privacy Policy for exactly what’s stored and how.",
    },
    {
      q: "What languages does it understand?",
      a: "English, Arabic, Lebanese dialect, and code-switched (mixed) speech — the way people actually talk.",
    },
    {
      q: "Do I have to tag people, topics, or places?",
      a: "Never. vournal builds your life index automatically from what you say — every person, topic, and place becomes a browsable thread, with the arc of how you felt over time.",
    },
    {
      q: "How much does it cost?",
      a: "vournal is free. vournal Plus is $9.99 a month, with the first month free for new subscribers: 150 entries a month, recordings up to 5 minutes, AI that acts on what you say, and vournal life on the web. Subscribe in the iPhone app (subscribing on the web opens soon); Plus then works on vournal life too, and you can cancel any time. See Pricing for the details.",
    },
    {
      q: "Is there an Android or web version?",
      a: "The app is on iPhone. On the web there’s vournal life: your tasks, calendar, projects, money and habits on a big screen, with the same account. It’s part of vournal Plus, which you get in the iPhone app for now; subscribing on the web opens soon.",
    },
  ];
  return (
    <section aria-labelledby="faq-h" className="mx-auto w-full max-w-[820px] px-5 py-20 sm:px-10 lg:py-[104px]">
      <h2 id="faq-h" className="font-serif mb-7 text-[34px] font-normal sm:text-[40px]">
        Questions
      </h2>
      <div className="divide-hairline divide-y-[1.5px] border-hairline border-b-[1.5px]">
        {qs.map((item) => (
          <FaqItem key={item.q} q={item.q} a={item.a} />
        ))}
      </div>
      <p className="text-secondary mt-8 text-sm">
        Something else?{" "}
        <a href={`mailto:${CONTACT_EMAIL}`} className="text-accent-deep underline underline-offset-4">
          {CONTACT_EMAIL}
        </a>
      </p>
    </section>
  );
}

/* ----------------------------------------------------------- BottomCta ---- */

function BottomCta() {
  return (
    <section aria-labelledby="end-h" className="flex flex-col items-center gap-[22px] px-5 pt-6 pb-24 text-center sm:pb-[120px]">
      <h2 id="end-h" className="font-serif text-[38px] leading-[1.08] font-normal sm:text-[56px]">
        <Hook first="Just talk." second="vournal sorts it." />
      </h2>
      <DownloadButton className="w-full max-w-[360px] sm:w-auto" />
      <span className="text-secondary text-sm">Free on iPhone</span>
    </section>
  );
}
