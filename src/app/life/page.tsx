import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { DownloadButton } from "@/components/DownloadButton";
import { BrowserShot } from "@/components/BrowserShot";
import { FaqItem } from "@/components/FaqItem";
import { Phone } from "@/components/Phone";
import { WEB_APP_URL, WEB_SIGNUP_URL } from "@/lib/site";

const title = "vournal life — your whole life on the big screen";
const description =
  "vournal life is vournal on the web: your day, tasks, projects, calendar, money and habits on one calm dashboard, in sync with the vournal app. Part of vournal Plus.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/life" },
  openGraph: { title, description, url: "/life", siteName: "vournal", type: "website", images: ["/life/dashboard-2026-12.jpg"] },
  twitter: { card: "summary_large_image", title, description, images: ["/life/dashboard-2026-12.jpg"] },
};

/**
 * The web dashboard's page (redesign 2026-12, canvas https://claude.ai/artifact/Pptyhxujs118hFZ77vpSiW):
 * what vournal life is, what it lays out, how it works with the app, and how to get it.
 */
export default function LifePage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <Features />
        <WithTheApp />
        <Faq />
        <BottomCta />
      </main>
      <SiteFooter />
    </>
  );
}

const wrap = "mx-auto w-full max-w-[1160px] px-5 sm:px-10";
const h2 = "font-serif text-[34px] leading-[1.1] font-normal sm:text-[44px]";

function OpenButton() {
  return (
    <a
      href={WEB_SIGNUP_URL}
      className="bg-accent-deep text-paper inline-flex h-[52px] items-center justify-center rounded-full px-[26px] text-[15.5px] font-medium transition-colors hover:bg-[#355a40]"
    >
      Get started <span aria-hidden>&nbsp;→</span>
    </a>
  );
}

/* ---------------------------------------------------------------- Hero ---- */

function Hero() {
  return (
    <section aria-labelledby="life-hero" className="flex flex-col items-center gap-[22px] px-5 pt-10 text-center sm:px-10 sm:pt-16">
      <p className="text-secondary text-xs font-medium tracking-[0.16em] uppercase">vournal life · on the web</p>
      <h1 id="life-hero" className="font-serif text-[42px] leading-[1.05] font-normal tracking-[-0.015em] sm:text-[64px]">
        Your whole life,
        <br />
        <span className="text-accent italic">on the big screen.</span>
      </h1>
      <p className="text-secondary max-w-[600px] text-base leading-relaxed sm:text-lg">
        Speak in the app; plan on the web. vournal life lays out your day, tasks, projects, calendar, money and habits on one calm dashboard, in sync with
        your phone.
      </p>
      <div className="mt-1.5 flex flex-wrap justify-center gap-3">
        <OpenButton />
        <DownloadButton variant="outline" className="h-[52px]" />
      </div>
      <p className="text-secondary text-[13.5px]">
        Part of vournal Plus · works in any modern browser ·{" "}
        <a href={WEB_APP_URL} className="text-accent-deep font-medium underline-offset-4 hover:underline">
          Sign in
        </a>
      </p>
      <div className="mt-9 w-full max-w-[1160px]">
        <BrowserShot src="/life/dashboard-2026-12.jpg" alt="The vournal life dashboard: today, up next, and your plan, money and life" preload />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ Features ---- */

const FEATURES = [
  { label: "Today", title: "Your day at a glance", body: "What’s next, what’s left, what you can spend, and how much of today is done." },
  {
    label: "Tasks & projects",
    title: "Everything to do, in order",
    body: "Today, tomorrow and later, with priorities and repeats. Big plans broken into projects.",
  },
  {
    label: "Calendar",
    title: "One calendar for everything dated",
    body: "Events, task due times, reminders and bills on the same day, week, month or year.",
  },
  {
    label: "Money",
    title: "Know what you can spend today",
    body: "Accounts, budgets, bills and debts in one place, and a spending plan that tells you each day what’s safe to spend.",
  },
  { label: "Habits & goals", title: "Streaks and the pace you need", body: "Daily habits with streaks, and goals that tell you what to save or do each month." },
];

function Features() {
  return (
    <section aria-labelledby="life-what" className={`${wrap} flex flex-col gap-11 py-20 lg:py-28`}>
      <h2 id="life-what" className={h2}>
        Everything you said,
        <br />
        <span className="text-accent italic">laid out to act on.</span>
      </h2>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((f) => (
          <div key={f.label} className="border-hairline bg-card flex flex-col gap-2.5 rounded-3xl border-[1.5px] p-7">
            <p className="text-secondary text-[11px] font-medium tracking-[0.14em] uppercase">{f.label}</p>
            <h3 className="font-serif text-2xl font-normal">{f.title}</h3>
            <p className="text-secondary text-[15px] leading-relaxed">{f.body}</p>
          </div>
        ))}
        <div className="bg-ink text-paper flex flex-col gap-2.5 rounded-3xl p-7">
          <p className="text-mint text-[11px] font-medium tracking-[0.14em] uppercase">Assistant</p>
          <h3 className="font-serif text-2xl font-normal">Ask in plain words</h3>
          <p className="text-night-2 text-[15px] leading-relaxed">“Add a coffee”, “move my dentist to Friday”. It does it, with a card to approve and Undo.</p>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------- WithTheApp ---- */

function WithTheApp() {
  const steps = [
    { title: "Speak in the app", body: "Talk once a day on your iPhone, the way you talk — English, Arabic, Lebanese dialect, mixed." },
    { title: "It lands on the web", body: "The to-dos and plans from what you said show up in vournal life, ready to sort, schedule and finish." },
    { title: "Plan at your desk", body: "Rearrange your week, check your money, move projects forward. Your phone sees every change." },
  ];
  return (
    <section aria-labelledby="life-sync" className="bg-paper-2 py-20 lg:py-24">
      <div className={`${wrap} flex flex-col items-center gap-14 lg:flex-row lg:gap-[72px]`}>
        <Phone name="recording" width={240} />
        <div className="flex flex-col gap-[22px] lg:flex-1">
          <h2 id="life-sync" className={h2}>
            Made to work
            <br />
            <span className="text-accent italic">with the app.</span>
          </h2>
          <ol className="flex flex-col gap-5">
            {steps.map((s, i) => (
              <li key={s.title} className="flex gap-[18px]">
                <span className="font-serif text-accent w-5 text-[22px]">{i + 1}</span>
                <span className="flex flex-col gap-1">
                  <strong className="text-base font-semibold">{s.title}</strong>
                  <span className="text-secondary text-[15px] leading-relaxed">{s.body}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- FAQ ---- */

function Faq() {
  const qs = [
    {
      q: "How do I get vournal life?",
      a: "Create your account at life.vournal.app, or in the vournal app on your iPhone. vournal life is part of vournal Plus, which you can subscribe to in the app or on the web. Already use the app? Sign in with the same account.",
    },
    {
      q: "Is it the same account as the app?",
      a: "Yes. Sign in with the same email and password, or the same Apple or Google sign-in. What you add on one shows up on the other.",
    },
    {
      q: "Does it work on any computer?",
      a: "Any modern browser on a Mac, Windows PC, Chromebook or tablet. You can also add it to your home screen like an app.",
    },
    {
      q: "Is my data private?",
      a: "Your data is yours, on the web as in the app. See our Privacy Policy for exactly what's stored and how.",
    },
  ];
  return (
    <section aria-labelledby="life-faq" className="mx-auto w-full max-w-[820px] px-5 py-20 sm:px-10 lg:py-24">
      <h2 id="life-faq" className="font-serif mb-7 text-[34px] font-normal sm:text-[40px]">
        Questions
      </h2>
      <div className="divide-hairline divide-y-[1.5px] border-hairline border-b-[1.5px]">
        {qs.map((item) => (
          <FaqItem key={item.q} q={item.q} a={item.a} />
        ))}
      </div>
      <p className="text-secondary mt-8 text-sm">
        More about the app on the{" "}
        <Link href="/" className="text-accent-deep underline underline-offset-4">
          home page
        </Link>
        .
      </p>
    </section>
  );
}

/* ----------------------------------------------------------- BottomCta ---- */

function BottomCta() {
  return (
    <section aria-labelledby="life-end" className="flex flex-col items-center gap-[22px] px-5 pt-6 pb-24 text-center sm:pb-[120px]">
      <h2 id="life-end" className="font-serif text-[38px] leading-[1.08] font-normal sm:text-[52px]">
        Say it on your phone.
        <br />
        <span className="text-accent italic">Run it from your desk.</span>
      </h2>
      <div className="flex flex-wrap justify-center gap-3">
        <OpenButton />
        <DownloadButton variant="outline" className="h-[52px]" />
      </div>
    </section>
  );
}
