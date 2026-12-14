import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { SiteNav, SiteFooter, CAL_URL } from "@/components/SiteNav";
import { useInView } from "@/hooks/use-in-view";
import { ROUTES, REGIONS, KINDS, KIND_LABEL, type AidKind, type RegionId, type Route as AidRoute } from "@/data/fullRides";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Counseling by Zuup — Your marks don't define your future" },
      {
        name: "description",
        content:
          "Free-first study abroad guidance and startup mentorship for students without money, connections, or perfect grades. 78+ full-ride routes worldwide. Book a free call.",
      },
      { property: "og:title", content: "Counseling by Zuup — Your marks don't define your future" },
      {
        property: "og:description",
        content: "The information rich kids inherit, handed to you free. 78+ full-ride routes. No gatekeeping.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://counseling.zuup.dev/og.png" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen">
      <SiteNav />
      <main id="main">
        <Hero />
        <TheGap />
        <TwoTracks />
        <TheReceipt />
        <TheBoard />
        <ThePlan />
        <TheFare />
        <Interlude />
        <FAQ />
        <FinalCTA />
      </main>
      <SiteFooter />
    </div>
  );
}

/* ---------------------------------- Hero ---------------------------------- */

function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-16 sm:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-24">
        <div>
          <p className="eyebrow">Zuup Counseling · Free-first · Student-first</p>
          <h1 className="font-display mt-5 text-balance text-5xl font-semibold leading-[1.02] sm:text-6xl lg:text-[4.6rem]">
            Your <span className="strike-rose">marks</span> don't define your future.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Study abroad or build something real, even without money, connections, or topper
            grades. The information rich kids quietly inherit — we hand it to you, free.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href={CAL_URL}
              target="_blank"
              rel="noreferrer"
              className="btn-primary px-7 py-3.5 text-base"
            >
              Book the free call <span aria-hidden="true">→</span>
            </a>
            <a href="#board" className="btn-ghost px-7 py-3.5 text-base">
              See the departure board <span aria-hidden="true">↓</span>
            </a>
          </div>
          <p className="eyebrow mt-10 leading-relaxed tracking-[0.18em]">
            SME Business of the Year 2025 · Teen-led nonprofit · 500+ youth trained · Published research
          </p>
        </div>

        <BoardingPass />
      </div>
    </section>
  );
}

function BoardingPass() {
  return (
    <a
      href={CAL_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="Book the free 30-minute call"
      className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background lg:rotate-1 lg:transition-transform lg:hover:rotate-0"
    >
      <div className="pass-card overflow-hidden">
        <div className="flex items-center justify-between border-b border-border px-6 py-3">
          <span className="font-mono text-[11px] font-semibold tracking-[0.2em] text-muted-foreground">
            BOARDING PASS
          </span>
          <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.2em] text-amber">
            <span className="blink-dot h-1.5 w-1.5 rounded-full bg-amber" aria-hidden="true" />
            NOW BOARDING
          </span>
        </div>

        <div className="px-6 py-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground">FROM</p>
              <p className="font-display mt-1 text-2xl font-semibold sm:text-3xl">Where you are</p>
            </div>
            <span className="mb-2 shrink-0 font-mono text-lg text-primary" aria-hidden="true">→</span>
            <div className="text-right">
              <p className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground">TO</p>
              <p className="font-display mt-1 text-2xl font-semibold text-primary sm:text-3xl">
                Anywhere
              </p>
            </div>
          </div>

          <dl className="mt-7 grid grid-cols-3 gap-4">
            <PassField label="PASSENGER" value="You" />
            <PassField label="FARE" value="₹0" highlight />
            <PassField label="SEAT" value="Open" />
          </dl>
        </div>

        <div className="pass-tear px-6 py-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground">
                GATE OPENS
              </p>
              <p className="mt-1 text-sm font-medium">
                Free 30-min call · no sales pitch
              </p>
            </div>
            <div className="barcode h-9 w-24 shrink-0" aria-hidden="true" />
          </div>
        </div>
      </div>
    </a>
  );
}

function PassField({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div>
      <dt className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground">{label}</dt>
      <dd className={`mt-1 font-mono text-sm font-semibold ${highlight ? "text-amber" : ""}`}>
        {value}
      </dd>
    </div>
  );
}

type BoardMode = "demo" | "worst" | "empty" | "one" | "huge";
const BOARD_MODES: BoardMode[] = ["demo", "worst", "empty", "one", "huge"];

function isBoardMode(value: string | null): value is BoardMode {
  return value !== null && BOARD_MODES.includes(value as BoardMode);
}

function getBoardRoutes(mode: BoardMode): AidRoute[] {
  if (mode === "empty") return [];
  if (mode === "one") return ROUTES.slice(0, 1);
  if (mode === "huge") {
    return Array.from({ length: 1000 }, (_, index) => ({
      ...ROUTES[index % ROUTES.length],
      name: `${ROUTES[index % ROUTES.length].name} route ${index + 1}`,
    }));
  }
  if (mode === "worst") {
    return [
      {
        name: "International Institute for Students with Extremely Long Programme Names",
        flag: "🌍",
        note: "Need-based full ride with a long eligibility note that should wrap cleanly instead of pushing the board wider than the viewport.",
        region: "glb",
        kind: "program",
      },
      {
        name: "École Polytechnique",
        flag: "🇫🇷",
        note: "Tuition-free + DAAD",
        region: "eur",
        kind: "free",
      },
    ];
  }
  return ROUTES;
}

/* --------------------------------- Shared --------------------------------- */

function SectionHead({
  index,
  label,
  title,
  lead,
}: {
  index: string;
  label: string;
  title: React.ReactNode;
  lead?: string;
}) {
  return (
    <header className="max-w-3xl">
      <p className="eyebrow">
        {index} · {label}
      </p>
      <h2 className="font-display mt-4 text-balance text-4xl font-semibold leading-tight sm:text-5xl">
        {title}
      </h2>
      {lead && <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{lead}</p>}
    </header>
  );
}

/* --------------------------------- The Gap -------------------------------- */

function TheGap() {
  const sold = [
    "\u20B92\u20135 lakh \u201Cpackages\u201D for filling forms",
    "Commissions from partner universities",
    "Pressure to take education loans",
    "Attention reserved for rank-holders",
  ];
  const truth = [
    "Public scholarship and aid data",
    "The right form names, and their deadlines",
    "A strategy built on your real profile",
    "Someone honest on your side of the table",
  ];
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
        <SectionHead
          index="01"
          label="The gap"
          title={
            <>
              The industry sells information{" "}
              <span className="text-primary">that was always public.</span>
            </>
          }
          lead="It just was never handed to you. That gap is what counseling agents charge lakhs to cross, and what keeps most students settling for less than they could get."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <Ledger heading="What they sell" items={sold} negative />
          <Ledger heading="What it actually is" items={truth} />
        </div>
      </div>
    </section>
  );
}

function Ledger({ heading, items, negative }: { heading: string; items: string[]; negative?: boolean }) {
  return (
    <div className="rounded-lg border border-border bg-card">
      <p className="eyebrow border-b border-border px-6 py-4">{heading}</p>
      <ul className="divide-y divide-border">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-3 px-6 py-4">
            {negative ? (
              <span className="mt-0.5 w-4 shrink-0 font-mono text-destructive" aria-hidden="true">−</span>
            ) : (
              <span className="mt-0.5 w-4 shrink-0 font-mono text-primary" aria-hidden="true">+</span>
            )}
            <span className={negative ? "text-muted-foreground" : "text-foreground"}>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* -------------------------------- Two tracks ------------------------------- */

function TwoTracks() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
        <SectionHead
          index="02"
          label="Two tracks"
          title="Fly out, or build here. We guide both."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <Track
            code="TRACK A"
            title="Study abroad"
            items={[
              "UG and PG guidance, non-topper friendly",
              "Profile-based strategy, not templates",
              "Aid, scholarship, and deadline mapping",
            ]}
          />
          <Track
            code="TRACK B"
            title="Build your path"
            items={[
              "Startup ideas taken to execution",
              "Projects that actually matter to admissions and life",
              "Skill-first growth over certificate collecting",
            ]}
          />
        </div>
      </div>
    </section>
  );
}

function Track({
  code,
  title,
  items,
}: {
  code: string;
  title: string;
  items: string[];
}) {
  return (
    <div className="rounded-lg border border-border bg-card p-7 transition-colors hover:border-primary/40">
      <div className="flex items-center justify-between">
        <span className="font-mono text-sm font-semibold tracking-[0.16em] text-primary">{code}</span>
        <span className="font-mono text-[11px] font-semibold tracking-[0.2em] text-muted-foreground">
          {code}
        </span>
      </div>
      <h3 className="font-display mt-5 text-2xl font-semibold">{title}</h3>
      <ul className="mt-4 space-y-2.5">
        {items.map((i) => (
          <li key={i} className="flex items-start gap-2.5 text-muted-foreground">
            <span className="mt-1 w-4 shrink-0 font-mono text-primary" aria-hidden="true">+</span> {i}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------- The Receipt ------------------------------- */

function TheReceipt() {
  const beats = [
    {
      stamp: "ENTRY 01 · ALONE AT 16",
      text: "I got into NYU. No counsellor. No coaching. No family in the loop. Just a 16-year-old with a laptop, late nights, and Google. Nobody around me had done this before, so nobody could tell me what I was missing.",
    },
    {
      stamp: "ENTRY 02 · THE FORM NOBODY MENTIONED",
      text: "NYU offered me 91% aid on tuition. Massive. Life-changing. But not a full ride, and I could have had the full ride. Why didn't I? Because I submitted my CSS Profile late. One form. One deadline. Nobody around me had even heard the words \u201CCSS Profile.\u201D That's not a merit problem. That's an information problem, and information is the one thing rich kids quietly inherit while the rest of us have to hunt for it.",
    },
    {
      stamp: "ENTRY 03 · WHY THIS EXISTS",
      text: "Here's what nobody says out loud: in India and most of Asia, the system rewards one type of kid. The one grinding 14 hours a day for rank, no projects, no skills, no curiosity. Meanwhile, colleges abroad are quietly handing full rides to students who actually built something, led something, cared about something. That gap is information. Zuup Counseling is free because that information should be free. I lost 9% of my tuition to a deadline I didn't know about. The next kid shouldn't lose anything.",
    },
  ];

  return (
    <section id="story" className="border-b border-border bg-card/30">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:py-24 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        <div>
          <SectionHead
            index="03"
            label="The receipt"
            title={
              <>
                One form. <span className="text-primary">One missed full ride.</span>
              </>
            }
          />
          <p className="mt-4 text-muted-foreground">By Jagrit Sachdev, founder of Zuup.</p>

          <ol className="mt-10 space-y-10 border-l border-border pl-7">
            {beats.map((b) => (
              <li key={b.stamp} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[33px] top-1.5 h-3 w-3 rounded-full border-2 border-primary bg-background"
                />
                <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-primary">
                  {b.stamp}
                </p>
                <p className="mt-2.5 text-lg leading-relaxed">{b.text}</p>
              </li>
            ))}
          </ol>
        </div>

        <aside className="lg:pt-24">
          <AidNotice />
        </aside>
      </div>
    </section>
  );
}

function AidNotice() {
  return (
    <div className="pass-card relative overflow-hidden p-7">
      <span className="stamp absolute right-5 top-16 text-xs">Could've been 100%</span>
      <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-muted-foreground">
        FINANCIAL AID NOTICE
      </p>
      <p className="mt-1 font-mono text-[11px] tracking-[0.2em] text-muted-foreground">
        NEW YORK UNIVERSITY
      </p>
      <p className="font-display mt-8 text-6xl font-semibold leading-none">
        91<span className="text-primary">%</span>
      </p>
      <p className="mt-2 text-muted-foreground">of tuition covered. Founder, age 16.</p>
      <dl className="mt-7 space-y-2 border-t border-border pt-5 font-mono text-xs">
        <div className="flex justify-between">
          <dt className="text-muted-foreground">APPLICATION</dt>
          <dd className="font-semibold text-foreground">SELF-MADE</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted-foreground">COUNSELLOR</dt>
          <dd className="font-semibold text-foreground">NONE</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted-foreground">CSS PROFILE</dt>
          <dd className="font-semibold text-destructive">LATE</dd>
        </div>
      </dl>
      <p className="mt-6 text-sm text-muted-foreground">
        That 9% gap is exactly what this exists to close.
      </p>
      <p className="eyebrow mt-5">Real outcome · No fake logos</p>
    </div>
  );
}

/* -------------------------------- The Board -------------------------------- */

function TheBoard() {
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState<RegionId | "all">("all");
  const [kind, setKind] = useState<AidKind | "all">("all");
  const devFixtures = import.meta.env.DEV;
  const [boardMode, setBoardMode] = useState<BoardMode>(() => {
    if (!devFixtures || typeof window === "undefined") return "demo";
    const requested = new URLSearchParams(window.location.search).get("data");
    return isBoardMode(requested) ? requested : "demo";
  });
  const { ref, inView } = useInView<HTMLDivElement>();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return getBoardRoutes(boardMode).filter((r) => {
      if (region !== "all" && r.region !== region) return false;
      if (kind !== "all" && r.kind !== kind) return false;
      if (q && !`${r.name} ${r.note}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [boardMode, query, region, kind]);

  const changeBoardMode = (next: BoardMode) => {
    setBoardMode(next);
    if (devFixtures && typeof window !== "undefined") {
      const url = new URL(window.location.href);
      if (next === "demo") url.searchParams.delete("data");
      else url.searchParams.set("data", next);
      window.history.replaceState({}, "", url);
    }
  };

  const regionCode = (id: RegionId) => REGIONS.find((r) => r.id === id)?.code ?? "";

  return (
    <section id="board" className="border-b border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
        <SectionHead
          index="04"
          label="Departures"
          title={
            <>
              You don't need rich parents.{" "}
              <span className="text-primary">You need the right form, on time.</span>
            </>
          }
          lead="A live board of universities and programs that pay 100%, across the US, UK, Europe, Asia, Africa and beyond. Need-based, merit, tuition-free. All real. All public. Filter it, search it, screenshot it."
        />

        {/* Controls */}
        <div className="mt-10 flex flex-col gap-4">
          <label className="relative block max-w-md">
            <span className="sr-only">Search destinations</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search a university or program"
              className="w-full rounded-md border border-input bg-card px-4 py-2.5 font-mono text-sm placeholder:text-muted-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </label>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by region">
            {REGIONS.map((r) => (
              <FilterChip key={r.id} active={region === r.id} onClick={() => setRegion(r.id)}>
                {r.label}
              </FilterChip>
            ))}
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by aid type">
            {KINDS.map((k) => (
              <FilterChip key={k.id} active={kind === k.id} onClick={() => setKind(k.id)} subtle>
                {k.label}
              </FilterChip>
            ))}
          </div>
        </div>

        {/* Board */}
        <div ref={ref} className={`board-shell mt-8 overflow-hidden ${inView ? "in-view" : ""}`}>
          <div className="flex items-center justify-between border-b border-border px-5 py-3">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.22em] text-amber">
              <span className="blink-dot h-1.5 w-1.5 rounded-full bg-amber" aria-hidden="true" />
              DEPARTURES · FULL RIDES ONLY
            </span>
            <span
              className="font-mono text-[11px] font-semibold tracking-[0.22em] text-muted-foreground"
              aria-live="polite"
            >
              {results.length} ROUTES
            </span>
          </div>

          <div
            aria-hidden="true"
            className="hidden grid-cols-[1.2fr_1.4fr_auto_auto] gap-4 border-b border-border px-5 py-2.5 font-mono text-[10px] tracking-[0.22em] text-muted-foreground sm:grid"
          >
            <span>DESTINATION</span>
            <span>AID</span>
            <span className="w-28">TYPE</span>
            <span className="w-10 text-right">REG</span>
          </div>

          {results.length === 0 ? (
            <p className="px-5 py-10 text-center text-muted-foreground">
              No routes match those filters. Clear them, or ask on the call — this board is
              non-exhaustive on purpose.
            </p>
          ) : (
            <ul className="divide-y divide-border">
              {results.map((r, i) => (
                <li
                  key={r.name}
                  className="board-row-anim grid grid-cols-1 gap-1 px-5 py-3 transition-colors hover:bg-white/[0.03] sm:grid-cols-[1.2fr_1.4fr_auto_auto] sm:items-center sm:gap-4"
                  style={{ "--d": `${Math.min(i, 26) * 22}ms` } as React.CSSProperties}
                >
                  <span className="font-mono text-sm font-semibold">
                    <span className="mr-2" aria-hidden="true">{r.flag}</span>
                    {r.name}
                  </span>
                  <span className="text-sm text-muted-foreground">{r.note}</span>
                  <span className="w-28 font-mono text-[10px] font-semibold tracking-[0.18em] text-amber">
                    {KIND_LABEL[r.kind]}
                  </span>
                  <span className="hidden w-10 text-right font-mono text-[10px] tracking-[0.18em] text-muted-foreground sm:block">
                    {regionCode(r.region)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
          Aid policies as published by each university or program. Eligibility varies by income,
          citizenship, course, and admission round. Always confirm on the official page before you
          plan around it.
        </p>

        {devFixtures && (
          <div className="break-ui-toggle mt-6" aria-label="Development data fixtures">
            <span className="font-mono text-[10px] tracking-[0.18em] text-muted-foreground">DEV DATA</span>
            {BOARD_MODES.map((mode) => (
              <button key={mode} type="button" aria-pressed={boardMode === mode} onClick={() => changeBoardMode(mode)}>
                {mode}
              </button>
            ))}
          </div>
        )}

        <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
          <a href={CAL_URL} target="_blank" rel="noreferrer" className="btn-primary px-6 py-3 text-sm">
            Find your routes on the call <span aria-hidden="true">→</span>
          </a>
          <p className="text-sm text-muted-foreground">
            …plus the many more we map to your specific profile.
          </p>
        </div>
      </div>
    </section>
  );
}

function FilterChip({
  active,
  onClick,
  children,
  subtle,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  subtle?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
        active
          ? subtle
            ? "border-amber/60 bg-amber/10 text-amber"
            : "border-primary/60 bg-primary/12 text-primary"
          : "border-border text-muted-foreground hover:border-white/25 hover:text-foreground"
      }`}
    >
      {children}
    </button>
  );
}

/* --------------------------------- The Plan -------------------------------- */

function ThePlan() {
  const steps = [
    { n: "01", t: "Book the free call", d: "Thirty minutes. Zero commitment, zero pitch." },
    { n: "02", t: "We map your reality", d: "Your grades, money, goals, constraints. No judgement." },
    { n: "03", t: "You leave with a route", d: "Universities, forms, deadlines. Built for you, not a template." },
    { n: "04", t: "Weekly support till you land", d: "Essays, applications, decisions. We stay until it's done." },
  ];
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
        <SectionHead index="05" label="The plan" title="From first call to final decision." />
        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <li key={s.n} className="rounded-lg border border-border bg-card p-6">
              <p className="font-mono text-sm font-semibold text-primary">{s.n}</p>
              <h3 className="mt-3 text-lg font-semibold">{s.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* --------------------------------- The Fare -------------------------------- */

function TheFare() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
        <SectionHead
          index="06"
          label="The fare"
          title={
            <>
              No one should pay to <span className="text-primary">figure out their life.</span>
            </>
          }
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="pass-card p-8">
            <p className="eyebrow">Standard fare</p>
            <p className="font-display mt-3 text-6xl font-semibold">₹0</p>
            <p className="mt-3 text-muted-foreground">
              The whole thing. Strategy, deadlines, forms, essay direction, weekly guidance. Free
              for every student who needs it. No catch, no asterisk.
            </p>
          </div>
          <div className="pass-card border-amber/30 p-8">
            <p className="eyebrow text-amber">Pay-it-forward fare</p>
            <p className="font-display mt-3 text-6xl font-semibold">
              ₹3,000<span className="text-xl font-normal text-muted-foreground">/mo</span>
            </p>
            <p className="mt-3 text-muted-foreground">
              Optional, and only if your family comfortably can. Every rupee funds the next
              student's ₹0. Same guidance either way.
            </p>
          </div>
        </div>
        <p className="eyebrow mt-8 leading-relaxed tracking-[0.18em]">
          No commissions from universities · No tie-ups shaping advice · No loan pushing ·
          Teen-led nonprofit
        </p>
      </div>
    </section>
  );
}

/* -------------------------------- Interlude -------------------------------- */

function Interlude() {
  return (
    <section className="border-b border-border bg-card/30">
      <div className="mx-auto max-w-4xl px-5 py-20 text-center sm:py-24">
        <p className="font-display text-balance text-4xl font-semibold leading-tight sm:text-6xl">
          Not built for toppers. <span className="text-primary">Built for doers.</span>
        </p>
        <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
          If you've been told you're average, this is for you. If you want more and don't know
          how, this is for you.
        </p>
      </div>
    </section>
  );
}

/* ----------------------------------- FAQ ----------------------------------- */

function FAQ() {
  const items = [
    {
      q: "Is this actually free?",
      a: "Yes. The 30-minute call is free, and ongoing guidance is free for students who can't pay. The optional ₹3,000/mo exists only for families who can afford it and want to fund the next student. No upsells on the call.",
    },
    {
      q: "What's the catch?",
      a: "There isn't one. Zuup is a teen-led nonprofit. We take no commissions from universities and have no tie-ups shaping our advice, so the only thing we optimize for is your outcome.",
    },
    {
      q: "Do I need good grades?",
      a: "No. This is built for students who aren't toppers. Universities abroad look at the full picture: essays, projects, what you've actually done. If you have drive, we work with your profile as it is.",
    },
    {
      q: "I'm in class 11 or 12. Is it too late?",
      a: "No, but the earlier you start, the more doors stay open. Class 11 is ideal. Class 12 still works with a focused plan. Even post-12th, there are gap-year and transfer routes worth mapping. Book the call and we'll tell you honestly where you stand.",
    },
    {
      q: "Is this only for study abroad?",
      a: "No. The second track is for builders: turning ideas into projects and startups, and growing real skills. Many students run both tracks at once, because the things you build become the strongest part of your application.",
    },
    {
      q: "What happens after I book the call?",
      a: "You get a calendar invite. On the call we ask about your situation, goals, and constraints, with no judgement. You leave with a clear next step whether you continue with us or not.",
    },
  ];
  return (
    <section id="faq" className="border-b border-border">
      <div className="mx-auto max-w-3xl px-5 py-20 sm:py-24">
        <SectionHead index="07" label="Questions" title="Answered straight." />
        <Accordion type="single" collapsible className="mt-10">
          {items.map((it, i) => (
            <AccordionItem key={it.q} value={`item-${i}`} className="border-border">
              <AccordionTrigger className="text-left text-lg font-semibold hover:no-underline">
                {it.q}
              </AccordionTrigger>
              <AccordionContent className="text-base leading-relaxed text-muted-foreground">
                {it.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

/* -------------------------------- Final CTA -------------------------------- */

function FinalCTA() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
      <div className="pass-card relative overflow-hidden p-10 sm:p-14">
        <span className="stamp absolute right-8 top-8 hidden text-xs sm:inline-block">On time</span>
        <div className="max-w-2xl">
          <p className="eyebrow">Final call</p>
          <h2 className="font-display mt-4 text-balance text-4xl font-semibold leading-tight sm:text-5xl">
            The next deadline won't slip past you.
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A free 30-minute call with someone who has actually done this. No pitch, no pressure.
            You leave with next steps either way.
          </p>
          <a
            href={CAL_URL}
            target="_blank"
            rel="noreferrer"
            className="btn-primary mt-8 px-8 py-4 text-base"
          >
            Book the free call <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
