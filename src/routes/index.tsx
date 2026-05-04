import { createFileRoute } from "@tanstack/react-router";
import { SiteNav, SiteFooter, CAL_URL } from "@/components/SiteNav";
import { Globe2, Rocket, ShieldCheck, Sparkles, ArrowRight, Check, X, GraduationCap } from "lucide-react";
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
      { name: "description", content: "Study abroad guidance & startup mentorship for students who don't have money, connections, or perfect grades. Free-first model. Book a free call." },
      { property: "og:title", content: "Counseling by Zuup — Your marks don't define your future" },
      { property: "og:description", content: "Global opportunities. No gatekeeping. Real guidance for doers — not just toppers." },
      { property: "og:type", content: "website" },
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
        <Problem />
        <WhatWeDo />
        <HowItWorks />
        <Story />
        <Pricing />
        <Emotional />
        <WhyZuup />
        <FAQ />
        <FinalCTA />
      </main>
      <SiteFooter />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-primary/20 blur-[120px] animate-float-glow" />
      </div>
      <div className="mx-auto max-w-4xl px-5 pb-16 pt-20 text-center sm:pt-28">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm text-primary">
          <Sparkles className="h-3.5 w-3.5" /> Student-first · Free for those who need it
        </div>
        <h1 className="text-balance text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl">
          Your marks don't <br className="hidden sm:block" />
          <span className="text-gradient-primary">define your future.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-balance text-lg text-muted-foreground sm:text-xl">
          Study abroad or build something real — even if you don't have money, connections, or perfect grades.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={CAL_URL}
            target="_blank"
            rel="noreferrer"
            className="btn-glow inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-primary to-primary-glow px-7 py-4 text-base font-semibold text-primary-foreground sm:w-auto"
          >
            Book a Free Call <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="#how"
            className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-border bg-card/40 px-7 py-4 text-base font-semibold text-foreground backdrop-blur transition-colors hover:bg-accent sm:w-auto"
          >
            How It Works
          </a>
        </div>
        <p className="mt-8 text-sm text-muted-foreground">
          Global opportunities. <span className="text-foreground">No gatekeeping.</span>
        </p>
      </div>
    </section>
  );
}

function Problem() {
  const points = [
    "Counseling that costs lakhs",
    "Focus only on toppers and rank-holders",
    "Constant pressure to take education loans",
    "Generic advice, no real guidance",
  ];
  return (
    <section className="mx-auto max-w-5xl px-5 py-20">
      <h2 className="text-center text-4xl font-bold tracking-tight sm:text-5xl">
        The system isn't <span className="text-gradient-primary">built for everyone.</span>
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
        Most students are quietly told to settle. We disagree.
      </p>
      <div className="mt-12 grid gap-4 sm:grid-cols-2">
        {points.map((p) => (
          <div key={p} className="glass-card flex items-start gap-3 rounded-2xl p-5">
            <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-destructive/15 text-destructive">
              <X className="h-4 w-4" />
            </div>
            <p className="text-base text-foreground">{p}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function WhatWeDo() {
  return (
    <section className="mx-auto max-w-5xl px-5 py-20">
      <h2 className="text-center text-4xl font-bold tracking-tight sm:text-5xl">What we do</h2>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <Card
          icon={<Globe2 className="h-6 w-6" />}
          title="Study Abroad"
          items={["UG + PG guidance", "Profile-based strategy", "Non-topper friendly approach"]}
        />
        <Card
          icon={<Rocket className="h-6 w-6" />}
          title="Build Your Path"
          items={["Startup ideas → execution", "Projects that actually matter", "Skill-first growth"]}
        />
      </div>
    </section>
  );
}

function Card({ icon, title, items }: { icon: React.ReactNode; title: string; items: string[] }) {
  return (
    <div className="glass-card group relative overflow-hidden rounded-3xl p-8 transition-all hover:border-primary/30">
      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary/10 blur-3xl transition-opacity group-hover:opacity-100" />
      <div className="relative">
        <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary-glow text-primary-foreground">
          {icon}
        </div>
        <h3 className="text-2xl font-bold">{title}</h3>
        <ul className="mt-4 space-y-2">
          {items.map((i) => (
            <li key={i} className="flex items-center gap-2 text-muted-foreground">
              <Check className="h-4 w-4 text-primary" /> {i}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function HowItWorks() {
  const steps = [
    { n: "01", t: "Book a call", d: "Free 30-minute conversation. Zero commitment." },
    { n: "02", t: "We understand you", d: "Your situation, goals, constraints — no judgement." },
    { n: "03", t: "Get a clear path", d: "A roadmap built around you, not a template." },
    { n: "04", t: "Weekly guidance", d: "Ongoing support so you actually execute." },
  ];
  return (
    <section id="how" className="mx-auto max-w-6xl px-5 py-20">
      <h2 className="text-center text-4xl font-bold tracking-tight sm:text-5xl">How it works</h2>
      <div className="mt-12 grid gap-4 md:grid-cols-4">
        {steps.map((s) => (
          <div key={s.n} className="glass-card rounded-2xl p-6">
            <div className="text-gradient-primary text-3xl font-bold">{s.n}</div>
            <h3 className="mt-2 text-lg font-semibold">{s.t}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section className="mx-auto max-w-4xl px-5 py-20">
      <h2 className="text-center text-4xl font-bold tracking-tight sm:text-5xl">
        No one should pay to <span className="text-gradient-primary">figure out their life.</span>
      </h2>
      <div className="mt-12 grid gap-5 md:grid-cols-2">
        <div className="glass-card rounded-3xl p-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">Free</p>
          <p className="mt-2 text-4xl font-bold">₹0</p>
          <p className="mt-2 text-muted-foreground">For everyone who needs it. No catch, no asterisk.</p>
        </div>
        <div className="glass-card rounded-3xl border-primary/30 p-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">Optional Support</p>
          <p className="mt-2 text-4xl font-bold">₹3,000<span className="text-base font-normal text-muted-foreground">/mo</span></p>
          <p className="mt-2 text-muted-foreground">Only if you can afford it. Helps us reach more students.</p>
        </div>
      </div>
    </section>
  );
}

function Emotional() {
  return (
    <section className="relative mx-auto max-w-4xl px-5 py-20 text-center">
      <h2 className="text-balance text-4xl font-bold tracking-tight sm:text-6xl">
        Not built for toppers. <br />
        <span className="text-gradient-primary">Built for doers.</span>
      </h2>
      <div className="mx-auto mt-8 max-w-2xl space-y-3 text-lg text-muted-foreground">
        <p>If you've been told you're <span className="text-foreground">average</span> — this is for you.</p>
        <p>If you want more but don't know how — <span className="text-foreground">this is for you.</span></p>
      </div>
    </section>
  );
}

function WhyZuup() {
  const items = [
    "No commissions from universities",
    "No university tie-ups influencing advice",
    "No loan pushing or financial pressure",
    "Just real, honest guidance",
  ];
  return (
    <section className="mx-auto max-w-5xl px-5 py-20">
      <h2 className="text-center text-4xl font-bold tracking-tight sm:text-5xl">Why Zuup</h2>
      <div className="mt-12 grid gap-4 sm:grid-cols-2">
        {items.map((i) => (
          <div key={i} className="glass-card flex items-center gap-3 rounded-2xl p-5">
            <ShieldCheck className="h-5 w-5 shrink-0 text-primary" />
            <span>{i}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="mx-auto max-w-4xl px-5 py-24">
      <div className="glass-card relative overflow-hidden rounded-3xl p-10 text-center sm:p-16">
        <div className="pointer-events-none absolute inset-0 -z-10 opacity-60">
          <div className="absolute left-1/2 top-0 h-60 w-[600px] -translate-x-1/2 rounded-full bg-primary/30 blur-3xl" />
        </div>
        <h2 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl">
          Talk to someone who <span className="text-gradient-primary">actually gets it.</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          A free 30-minute call. No sales pitch, no pressure. Just clarity.
        </p>
        <a
          href={CAL_URL}
          target="_blank"
          rel="noreferrer"
          className="btn-glow mt-8 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-primary to-primary-glow px-8 py-4 text-base font-semibold text-primary-foreground"
        >
          Book Your Call <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}

function Story() {
  const beats = [
    {
      label: "Beat 1 — Alone at 16",
      text: "I got into NYU. No counsellor. No coaching. No family in the loop. Just a 16-year-old with a laptop, late nights, and Google. Nobody around me had done this before — so nobody could tell me what I was missing.",
    },
    {
      label: "Beat 2 — The form nobody told me about",
      text: "NYU offered me 91% aid on tuition. Massive. Life-changing. But not a full ride — and I could have had the full ride. Why didn't I? Because I submitted my CSS Profile late. One form. One deadline. Nobody around me had even heard the words 'CSS Profile.' That's not a merit problem. That's an information problem — and information is the one thing rich kids quietly inherit and the rest of us have to hunt for.",
    },
    {
      label: "Beat 3 — Why this exists",
      text: "Here's the thing nobody says out loud: in India and most of Asia, the system rewards one type of kid — the JEE kid grinding 14 hours a day, no projects, no skills, no curiosity, just rank. Meanwhile colleges abroad are quietly handing out full rides to students who actually built something, led something, cared about something. That gap is information. Zuup Counseling is free because that information should be free. I lost 9% of my tuition to a deadline I didn't know about. The next kid shouldn't lose anything.",
    },
  ];

  const fullRideUnis: { name: string; domain: string; country: string; note: string }[] = [
    // USA — Ivies + Elites
    { name: "NYU", domain: "nyu.edu", country: "🇺🇸", note: "AnBryce — full tuition" },
    { name: "Harvard", domain: "harvard.edu", country: "🇺🇸", note: "Free if family income < $85k" },
    { name: "Yale", domain: "yale.edu", country: "🇺🇸", note: "100% need met, no loans" },
    { name: "Princeton", domain: "princeton.edu", country: "🇺🇸", note: "Full ride < $100k income" },
    { name: "Stanford", domain: "stanford.edu", country: "🇺🇸", note: "Knight-Hennessy + need-based" },
    { name: "MIT", domain: "mit.edu", country: "🇺🇸", note: "Free if income < $100k" },
    { name: "Columbia", domain: "columbia.edu", country: "🇺🇸", note: "100% demonstrated need" },
    { name: "UPenn", domain: "upenn.edu", country: "🇺🇸", note: "Grant-only aid, no loans" },
    { name: "Dartmouth", domain: "dartmouth.edu", country: "🇺🇸", note: "Free if income < $125k" },
    { name: "Brown", domain: "brown.edu", country: "🇺🇸", note: "100% need met" },
    { name: "Cornell", domain: "cornell.edu", country: "🇺🇸", note: "Need-blind for US students" },
    { name: "Duke", domain: "duke.edu", country: "🇺🇸", note: "Karsh Intl — full ride" },
    { name: "Vanderbilt", domain: "vanderbilt.edu", country: "🇺🇸", note: "Cornelius Vanderbilt Scholarship" },
    { name: "WashU", domain: "wustl.edu", country: "🇺🇸", note: "Danforth Scholars — full ride" },
    { name: "Notre Dame", domain: "nd.edu", country: "🇺🇸", note: "100% need met" },
    { name: "USC", domain: "usc.edu", country: "🇺🇸", note: "Trustee & Mork — full ride" },
    { name: "Emory", domain: "emory.edu", country: "🇺🇸", note: "Emory Scholars Program" },
    { name: "Rice", domain: "rice.edu", country: "🇺🇸", note: "Free tuition < $140k income" },
    { name: "Caltech", domain: "caltech.edu", country: "🇺🇸", note: "Free tuition < $100k" },
    { name: "Johns Hopkins", domain: "jhu.edu", country: "🇺🇸", note: "100% need, no loans" },
    { name: "Northwestern", domain: "northwestern.edu", country: "🇺🇸", note: "100% need met, no loans" },
    { name: "U Chicago", domain: "uchicago.edu", country: "🇺🇸", note: "Odyssey — free tuition" },
    { name: "Amherst", domain: "amherst.edu", country: "🇺🇸", note: "Need-blind, full ride" },
    { name: "Williams", domain: "williams.edu", country: "🇺🇸", note: "All-grant, no loans" },
    { name: "Pomona", domain: "pomona.edu", country: "🇺🇸", note: "100% need, no loans" },
    { name: "Davis UWC", domain: "davisuwcscholars.org", country: "🇺🇸", note: "Full ride · 90+ colleges" },

    // UK
    { name: "Oxford", domain: "ox.ac.uk", country: "🇬🇧", note: "Reach Oxford · Crankstart" },
    { name: "Cambridge", domain: "cam.ac.uk", country: "🇬🇧", note: "Gates Cambridge — full ride" },
    { name: "LSE", domain: "lse.ac.uk", country: "🇬🇧", note: "Undergrad Support Scheme" },
    { name: "Imperial", domain: "imperial.ac.uk", country: "🇬🇧", note: "President's Scholarship" },
    { name: "UCL", domain: "ucl.ac.uk", country: "🇬🇧", note: "Global Undergrad Scholarships" },
    { name: "Edinburgh", domain: "ed.ac.uk", country: "🇬🇧", note: "Edinburgh Global awards" },
    { name: "St Andrews", domain: "st-andrews.ac.uk", country: "🇬🇧", note: "Global Excellence awards" },

    // Canada
    { name: "U Toronto", domain: "utoronto.ca", country: "🇨🇦", note: "Lester B. Pearson — full ride" },
    { name: "UBC", domain: "ubc.ca", country: "🇨🇦", note: "Intl Major Entrance Schol." },
    { name: "McGill", domain: "mcgill.ca", country: "🇨🇦", note: "Major Entrance Scholarships" },
    { name: "Waterloo", domain: "uwaterloo.ca", country: "🇨🇦", note: "President's Intl Scholarship" },

    // Europe
    { name: "Sciences Po", domain: "sciencespo.fr", country: "🇫🇷", note: "Émile Boutmy — full tuition" },
    { name: "École Polytechnique", domain: "polytechnique.edu", country: "🇫🇷", note: "Bachelor scholarships" },
    { name: "TU Munich", domain: "tum.de", country: "🇩🇪", note: "Tuition-free + DAAD" },
    { name: "Heidelberg", domain: "uni-heidelberg.de", country: "🇩🇪", note: "Tuition-free + DAAD" },
    { name: "ETH Zürich", domain: "ethz.ch", country: "🇨🇭", note: "ETH Excellence Scholarship" },
    { name: "EPFL", domain: "epfl.ch", country: "🇨🇭", note: "Excellence Fellowships" },
    { name: "Bocconi", domain: "unibocconi.eu", country: "🇮🇹", note: "Full tuition merit awards" },
    { name: "IE University", domain: "ie.edu", country: "🇪🇸", note: "IE Foundation scholarships" },
    { name: "Trinity Dublin", domain: "tcd.ie", country: "🇮🇪", note: "Global Excellence awards" },
    { name: "KU Leuven", domain: "kuleuven.be", country: "🇧🇪", note: "Science@Leuven scholarships" },
    { name: "Karolinska", domain: "ki.se", country: "🇸🇪", note: "Global Master's scholarships" },
    { name: "Lund", domain: "lunduniversity.lu.se", country: "🇸🇪", note: "Global Scholarship" },

    // Aus / NZ
    { name: "U Melbourne", domain: "unimelb.edu.au", country: "🇦🇺", note: "Intl Undergrad Scholarship" },
    { name: "ANU", domain: "anu.edu.au", country: "🇦🇺", note: "Chancellor's Intl Scholarship" },
    { name: "U Sydney", domain: "sydney.edu.au", country: "🇦🇺", note: "Sydney Scholars Awards" },
    { name: "U Auckland", domain: "auckland.ac.nz", country: "🇳🇿", note: "Intl Excellence Scholarship" },

    // Asia
    { name: "NUS", domain: "nus.edu.sg", country: "🇸🇬", note: "Science & Tech Undergrad Schol." },
    { name: "NTU Singapore", domain: "ntu.edu.sg", country: "🇸🇬", note: "Nanyang Scholarship — full ride" },
    { name: "HKU", domain: "hku.hk", country: "🇭🇰", note: "HKU Foundation Entrance Schol." },
    { name: "HKUST", domain: "hkust.hk", country: "🇭🇰", note: "Full tuition merit scholarships" },
    { name: "U Tokyo", domain: "u-tokyo.ac.jp", country: "🇯🇵", note: "MEXT — full ride + stipend" },
    { name: "Waseda", domain: "waseda.jp", country: "🇯🇵", note: "Intl Student Scholarship" },
    { name: "KAIST", domain: "kaist.ac.kr", country: "🇰🇷", note: "Intl Student Scholarship" },
    { name: "Seoul Nat'l", domain: "snu.ac.kr", country: "🇰🇷", note: "SNU Global Scholarship" },
    { name: "Tsinghua", domain: "tsinghua.edu.cn", country: "🇨🇳", note: "Schwarzman + CSC — full ride" },
    { name: "Peking", domain: "pku.edu.cn", country: "🇨🇳", note: "Yenching + CSC scholarships" },

    // Middle East / Africa / LatAm
    { name: "NYU Abu Dhabi", domain: "nyuad.nyu.edu", country: "🇦🇪", note: "Need-blind · full rides common" },
    { name: "KAUST", domain: "kaust.edu.sa", country: "🇸🇦", note: "Full ride + stipend" },
    { name: "Ashesi", domain: "ashesi.edu.gh", country: "🇬🇭", note: "MasterCard Foundation Scholars" },
    { name: "AIMS", domain: "aims.ac.za", country: "🇿🇦", note: "Full ride STEM master's" },
    { name: "Tec de Monterrey", domain: "tec.mx", country: "🇲🇽", note: "Líderes del Mañana — full ride" },

    // Cross-border programs
    { name: "Schwarzman Scholars", domain: "schwarzmanscholars.org", country: "🌍", note: "Full ride · master's @ Tsinghua" },
    { name: "Rhodes Scholarship", domain: "rhodeshouse.ox.ac.uk", country: "🌍", note: "Full ride · Oxford" },
    { name: "Chevening", domain: "chevening.org", country: "🌍", note: "UK gov · full master's funding" },
    { name: "Fulbright", domain: "fulbrightonline.org", country: "🌍", note: "Full ride to study in the US" },
    { name: "Erasmus Mundus", domain: "eacea.ec.europa.eu", country: "🌍", note: "Joint EU master's · full ride" },
    { name: "DAAD", domain: "daad.de", country: "🌍", note: "Germany · full funding + stipend" },
    { name: "MEXT", domain: "studyinjapan.go.jp", country: "🌍", note: "Japan gov · full ride + stipend" },
    { name: "MasterCard Foundation", domain: "mastercardfdn.org", country: "🌍", note: "Full ride · 30+ partner unis" },
  ];
  return (
    <section
      id="story"
      className="relative border-y border-border/60 bg-card/30"
      aria-labelledby="story-heading"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-[1.3fr_1fr] md:gap-16 md:py-28">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">
            Why this exists
          </p>
          <h2
            id="story-heading"
            className="text-balance text-4xl font-bold tracking-tight sm:text-5xl"
          >
            One form. <span className="text-gradient-primary">One missed opportunity.</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            By Jagrit Sachdev, founder of Zuup.
          </p>

          <ol className="mt-10 space-y-8">
            {beats.map((b, i) => (
              <li key={b.label} className="relative pl-10">
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 flex h-7 w-7 items-center justify-center rounded-full border border-primary/40 bg-primary/10 text-xs font-bold text-primary"
                >
                  {i + 1}
                </span>
                <p className="text-xs font-semibold uppercase tracking-wider text-primary/80">
                  {b.label}
                </p>
                <p className="mt-2 text-lg leading-relaxed text-foreground">{b.text}</p>
              </li>
            ))}
          </ol>
        </div>

        <aside className="md:pt-16">
          <div className="glass-card relative overflow-hidden rounded-3xl p-8">
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-primary/20 blur-3xl" />
            <div className="relative">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary-glow text-primary-foreground">
                <GraduationCap className="h-6 w-6" />
              </div>
              <p className="mt-6 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Verified outcome
              </p>
              <p className="mt-2 text-3xl font-bold leading-tight">
                <span className="text-gradient-primary">91%</span> tuition aid at NYU
              </p>
              <p className="mt-3 text-muted-foreground">
                Founder, age 16. Could have been 100% — missed the CSS Profile deadline. That 9% gap is exactly what this exists to close.
              </p>
              <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" /> Real outcome · No fake logos
              </div>
            </div>
          </div>
        </aside>
      </div>

      <div className="mx-auto max-w-6xl px-5 pb-24">
        <div className="mb-10 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">
            Full rides exist · Worldwide
          </p>
          <h3 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
            You don't need rich parents. <span className="text-gradient-primary">You need the right form, on time.</span>
          </h3>
          <p className="mt-3 text-muted-foreground">
            A non-exhaustive list of universities and programs that pay 100% — across the US, UK, Europe, Asia, Africa, and beyond. Many need-based. Many merit. All real. All public.
          </p>
        </div>

        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {fullRideUnis.map((u) => (
            <li
              key={u.name}
              className="glass-card group flex items-center gap-3 rounded-2xl p-3 transition-colors hover:border-primary/40"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border/60 bg-white">
                <img
                  src={`https://www.google.com/s2/favicons?domain=${u.domain}&sz=64`}
                  alt={`${u.name} logo`}
                  loading="lazy"
                  width={32}
                  height={32}
                  className="h-7 w-7 object-contain"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).style.display = "none";
                  }}
                />
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold">
                  <span className="mr-1">{u.country}</span>
                  {u.name}
                </p>
                <p className="truncate text-[11px] leading-snug text-muted-foreground">
                  {u.note}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-xs text-muted-foreground">
          Aid policies as published by each university or program. Eligibility varies by income, citizenship, course, and admission round. Logos via favicon — trademarks belong to their owners; use here is informational only.
        </p>

        <div className="mt-10 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
          <a
            href={CAL_URL}
            target="_blank"
            rel="noreferrer"
            className="btn-glow inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-primary to-primary-glow px-6 py-3 text-sm font-semibold text-primary-foreground"
          >
            See which ones fit you <ArrowRight className="h-4 w-4" />
          </a>
          <p className="text-sm text-muted-foreground">
            …and many, many more we'll map to your profile on the call.
          </p>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const items = [
    {
      q: "Is this actually free?",
      a: "Yes. The 30-minute call is free, and ongoing guidance is free for students who can't pay. The optional ₹3,000/mo only exists for families who can afford it and want to help us reach more students. No upsells on the call.",
    },
    {
      q: "Do I need good grades?",
      a: "No. This is built for students who aren't toppers. Universities abroad look at the full picture — essays, projects, what you've actually done. If you have drive, we can work with your profile as it is.",
    },
    {
      q: "What happens after I book the call?",
      a: "You get a calendar invite. On the call we ask about your situation, goals, and constraints — no judgement. By the end you walk away with a clear next step, whether you continue with us or not.",
    },
  ];
  return (
    <section
      id="faq"
      className="mx-auto max-w-3xl px-5 py-20"
      aria-labelledby="faq-heading"
    >
      <h2
        id="faq-heading"
        className="text-center text-4xl font-bold tracking-tight sm:text-5xl"
      >
        Questions, <span className="text-gradient-primary">answered straight.</span>
      </h2>
      <Accordion type="single" collapsible className="mt-10 space-y-3">
        {items.map((it, i) => (
          <AccordionItem
            key={it.q}
            value={`item-${i}`}
            className="glass-card rounded-2xl border-0 px-6"
          >
            <AccordionTrigger className="text-left text-lg font-semibold hover:no-underline">
              {it.q}
            </AccordionTrigger>
            <AccordionContent className="text-base text-muted-foreground">
              {it.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
