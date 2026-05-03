import { Link } from "@tanstack/react-router";
import logo from "@/assets/zuup-logo.png";
import { Mail, Phone, Linkedin, ExternalLink, Code2, Timer, Globe } from "lucide-react";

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
        <Link to="/" className="flex items-center gap-2 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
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

const linkCls =
  "inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border/60 bg-card/30">
      <div className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-4">
            <Link to="/" className="flex items-center gap-2">
              <img src={logo} alt="" aria-hidden="true" className="h-8 w-8" />
              <span className="text-lg font-bold tracking-tight">
                Zuup <span className="text-primary">Counseling</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              A Zuup initiative — student-first counseling for study abroad and building real things.
              Global opportunities. No gatekeeping.
            </p>
            <a
              href={CAL_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-primary-glow px-4 py-2 text-sm font-semibold text-primary-foreground"
            >
              Book a Free Call <span aria-hidden="true">→</span>
            </a>
          </div>

          {/* Counseling links */}
          <nav aria-label="Counseling" className="md:col-span-2">
            <h2 className="text-sm font-semibold text-foreground">Counseling</h2>
            <ul className="mt-4 space-y-3">
              <li><Link to="/" className={linkCls}>Home</Link></li>
              <li><Link to="/mission" className={linkCls}>Mission</Link></li>
              <li><Link to="/privacy" className={linkCls}>Privacy</Link></li>
              <li><a href={CAL_URL} target="_blank" rel="noreferrer" className={linkCls}>Book a Call</a></li>
            </ul>
          </nav>

          {/* Zuup ecosystem */}
          <nav aria-label="Zuup ecosystem" className="md:col-span-3">
            <h2 className="text-sm font-semibold text-foreground">Zuup Ecosystem</h2>
            <ul className="mt-4 space-y-3">
              <li>
                <a href="https://zuup.dev" target="_blank" rel="noreferrer" className={linkCls}>
                  <Globe className="h-3.5 w-3.5" /><span>Zuup.dev</span><ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href="https://code.zuup.dev" target="_blank" rel="noreferrer" className={linkCls}>
                  <Code2 className="h-3.5 w-3.5" /><span>ZuupCode</span><ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href="https://time.zuup.dev" target="_blank" rel="noreferrer" className={linkCls}>
                  <Timer className="h-3.5 w-3.5" /><span>ZuupTime</span><ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href="https://zuup.dev/apply" target="_blank" rel="noreferrer" className={linkCls}>
                  <span>Hiring · State Heads</span><ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href="https://zuup.dev/our-story" target="_blank" rel="noreferrer" className={linkCls}>
                  <span>Our Story</span><ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </nav>

          {/* Contact */}
          <div className="md:col-span-3">
            <h2 className="text-sm font-semibold text-foreground">Get in touch</h2>
            <ul className="mt-4 space-y-3">
              <li>
                <a href="mailto:jagrit@zuup.dev" className={linkCls}>
                  <Mail className="h-3.5 w-3.5" /><span>jagrit@zuup.dev</span>
                </a>
              </li>
              <li>
                <a href="tel:+911135504576" className={linkCls}>
                  <Phone className="h-3.5 w-3.5" /><span>+91 113-550-4576</span>
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com/in/jagritsachdev" target="_blank" rel="noreferrer" className={linkCls}>
                  <Linkedin className="h-3.5 w-3.5" /><span>Jagrit Sachdev</span>
                </a>
              </li>
            </ul>
            <p className="mt-5 text-xs text-muted-foreground">
              SME Business of the Year 2025 · A Zylon Labs Initiative
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Counseling by Zuup. Empowerment over charity.</p>
          <p>Made with care in India.</p>
        </div>
      </div>
    </footer>
  );
}

export { CAL_URL };
