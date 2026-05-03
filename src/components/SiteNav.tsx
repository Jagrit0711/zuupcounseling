import { Link } from "@tanstack/react-router";
import logo from "@/assets/zuup-logo.png";
import {
  Mail,
  Phone,
  Linkedin,
  ExternalLink,
  Code2,
  Timer,
  ShieldCheck,
  GraduationCap,
  Trophy,
  Sparkles,
  Heart,
  ArrowUpRight,
} from "lucide-react";

const CAL_URL = "https://cal.com/jagritsachdev/30min";

export function SiteNav() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to main content
      </a>
      <nav aria-label="Primary" className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link
          to="/"
          className="flex items-center gap-2 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <img src={logo} alt="" aria-hidden="true" className="h-7 w-7" />
          <span className="text-lg font-bold tracking-tight">
            Zuup <span className="text-primary">Counseling</span>
          </span>
        </Link>
        <div className="flex items-center gap-2 sm:gap-4">
          <Link
            to="/mission"
            className="hidden rounded-md px-2 py-1 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:inline"
          >
            Mission
          </Link>
          <a
            href={CAL_URL}
            target="_blank"
            rel="noreferrer"
            className="btn-glow inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-primary-glow px-5 py-2 text-sm font-semibold text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Book a Call <span aria-hidden="true">→</span>
          </a>
        </div>
      </nav>
    </header>
  );
}

type FooterLinkItem = { label: string; href: string; external?: boolean; internal?: string };
type Col = { heading: string; links: FooterLinkItem[] };

const programs: Col = {
  heading: "Programs",
  links: [
    { label: "Counseling — Home", href: "/", internal: "/" },
    { label: "Our Mission", href: "/mission", internal: "/mission" },
    { label: "Book a Free Call", href: CAL_URL, external: true },
    { label: "Apply / Hiring", href: "https://zuup.dev/apply", external: true },
    { label: "Our Story", href: "https://zuup.dev/our-story", external: true },
    { label: "Privacy Policy", href: "/privacy", internal: "/privacy" },
  ],
};

const ecosystem: Col = {
  heading: "Zuup Ecosystem",
  links: [
    { label: "Zuup.dev", href: "https://zuup.dev", external: true },
    { label: "ZuupCode — Browser IDE", href: "https://code.zuup.dev", external: true },
    { label: "ZuupTime — Time Tracker", href: "https://time.zuup.dev", external: true },
    { label: "Zuup Auth", href: "https://auth.zuup.dev", external: true },
    { label: "Schools Program", href: "https://zuup.dev", external: true },
    { label: "Hackathons", href: "https://zuup.dev", external: true },
  ],
};

const resources: Col = {
  heading: "Resources",
  links: [
    { label: "Research Paper (IJRASET)", href: "https://doi.org/10.22214/ijraset.2025.73265", external: true },
    { label: "SME Award 2025", href: "https://www.greatcompanies.in/post/zuup-sme-business-of-the-year-award-winner-2025", external: true },
    { label: "AI Job Finder", href: "https://zuup.dev", external: true },
    { label: "Blog", href: "https://zuup.dev", external: true },
    { label: "Contact Zuup", href: "https://zuup.dev/#contact", external: true },
  ],
};

function FooterLink({ link }: { link: FooterLinkItem }) {
  const cls =
    "group inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded";
  if (link.internal) {
    return (
      <Link to={link.internal} className={cls}>
        <span>{link.label}</span>
      </Link>
    );
  }
  return (
    <a href={link.href} target={link.external ? "_blank" : undefined} rel={link.external ? "noreferrer" : undefined} className={cls}>
      <span>{link.label}</span>
      {link.external && (
        <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-70" aria-hidden="true" />
      )}
    </a>
  );
}

function Badge({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/60 px-2.5 py-1 text-xs text-muted-foreground">
      <span className="text-primary" aria-hidden="true">{icon}</span>
      {children}
    </span>
  );
}

function ToolCard({ icon, title, sub, href }: { icon: React.ReactNode; title: string; sub: string; href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group flex items-center gap-3 rounded-2xl border border-border bg-card/40 p-4 transition-all hover:border-primary/40 hover:bg-card/70"
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary-glow text-primary-foreground" aria-hidden="true">
        {icon}
      </span>
      <span className="flex-1">
        <span className="block text-sm font-semibold text-foreground">{title}</span>
        <span className="block text-xs text-muted-foreground">{sub}</span>
      </span>
      <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" aria-hidden="true" />
    </a>
  );
}

export function SiteFooter() {
  return (
    <footer className="relative mt-24 overflow-hidden border-t border-border/60">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-40 w-[700px] -translate-x-1/2 rounded-full bg-primary/15 blur-[100px]" />
      </div>

      {/* About strip — explains what Zuup is */}
      <div className="border-b border-border/60 bg-card/20">
        <div className="mx-auto max-w-6xl px-5 py-12">
          <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs text-primary">
                <Sparkles className="h-3 w-3" aria-hidden="true" /> A Zylon Labs Initiative
              </div>
              <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                What is <span className="text-gradient-primary">Zuup?</span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Zuup is a teen-led NPO empowering underprivileged youth through free training in
                graphic design, video editing, web development, and coding. We build developer
                tools (ZuupCode, ZuupTime, Zuup Auth), run school programs and hackathons, and
                place trainees into real freelance work.
                <span className="text-foreground"> Empowerment over charity.</span>
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <Badge icon={<Trophy className="h-3 w-3" />}>SME Business of the Year 2025</Badge>
                <Badge icon={<GraduationCap className="h-3 w-3" />}>500+ Youth Trained</Badge>
                <Badge icon={<Heart className="h-3 w-3" />}>150+ Placements</Badge>
                <Badge icon={<ShieldCheck className="h-3 w-3" />}>10+ Partner NGOs</Badge>
              </div>
            </div>
            <div className="flex flex-col items-start gap-3 md:items-end">
              <a
                href="https://zuup.dev"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
              >
                Visit zuup.dev <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={CAL_URL}
                target="_blank"
                rel="noreferrer"
                className="btn-glow inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-primary-glow px-5 py-2 text-sm font-semibold text-primary-foreground"
              >
                Book a Free Call <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Tools row */}
      <div className="mx-auto max-w-6xl px-5 pt-12">
        <div className="grid gap-3 sm:grid-cols-3">
          <ToolCard icon={<Code2 className="h-4 w-4" />} title="ZuupCode" sub="Browser IDE · 30+ langs" href="https://code.zuup.dev" />
          <ToolCard icon={<Timer className="h-4 w-4" />} title="ZuupTime" sub="Coding time tracker" href="https://time.zuup.dev" />
          <ToolCard icon={<ShieldCheck className="h-4 w-4" />} title="Zuup Auth" sub="OAuth 2.1 · Developer-first" href="https://auth.zuup.dev" />
        </div>
      </div>

      {/* Main grid */}
      <div className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Link to="/" className="flex items-center gap-2">
              <img src={logo} alt="" aria-hidden="true" className="h-9 w-9" />
              <span className="text-lg font-bold tracking-tight">
                Zuup <span className="text-primary">Counseling</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Student-first counseling for study abroad and building real things. Global
              opportunities. No gatekeeping. No commissions. Just real guidance.
            </p>

            <ul className="mt-6 space-y-2.5">
              <li>
                <a href="mailto:jagrit@zuup.dev" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
                  <Mail className="h-4 w-4 text-primary" aria-hidden="true" />
                  <span>jagrit@zuup.dev</span>
                </a>
              </li>
              <li>
                <a href="tel:+911135504576" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
                  <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
                  <span>+91 113-550-4576</span>
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com/in/jagritsachdev" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
                  <Linkedin className="h-4 w-4 text-primary" aria-hidden="true" />
                  <span>Jagrit Sachdev</span>
                </a>
              </li>
            </ul>
          </div>

          <nav aria-label={programs.heading} className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">{programs.heading}</h3>
            <ul className="mt-4 space-y-3">
              {programs.links.map((l) => <li key={l.label}><FooterLink link={l} /></li>)}
            </ul>
          </nav>

          <nav aria-label={ecosystem.heading} className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">{ecosystem.heading}</h3>
            <ul className="mt-4 space-y-3">
              {ecosystem.links.map((l) => <li key={l.label}><FooterLink link={l} /></li>)}
            </ul>
          </nav>

          <nav aria-label={resources.heading} className="md:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">{resources.heading}</h3>
            <ul className="mt-4 space-y-3">
              {resources.links.map((l) => <li key={l.label}><FooterLink link={l} /></li>)}
            </ul>
          </nav>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Zuup — Teen-Led NPO · A Zylon Labs Initiative</p>
          <p className="inline-flex items-center gap-1.5">
            Made with <Heart className="h-3 w-3 fill-primary text-primary" aria-hidden="true" /> in India
          </p>
        </div>
      </div>
    </footer>
  );
}

export { CAL_URL };
