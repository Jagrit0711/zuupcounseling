import { Link } from "@tanstack/react-router";
import logo from "@/assets/zuup-logo.png";

const CAL_URL = "https://cal.com/jagritsachdev/30min";

export function SiteNav() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="Zuup" className="h-7 w-7" />
          <span className="text-lg font-bold tracking-tight">
            Zuup <span className="text-primary">Counseling</span>
          </span>
        </Link>
        <div className="flex items-center gap-2 sm:gap-4">
          <Link
            to="/mission"
            className="hidden text-sm text-muted-foreground transition-colors hover:text-foreground sm:inline"
          >
            Mission
          </Link>
          <a
            href={CAL_URL}
            target="_blank"
            rel="noreferrer"
            className="btn-glow inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-primary-glow px-5 py-2 text-sm font-semibold text-primary-foreground"
          >
            Book a Call →
          </a>
        </div>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 mt-24">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row">
        <div className="flex items-center gap-2">
          <img src={logo} alt="Zuup" className="h-5 w-5" />
          <span className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Counseling by Zuup
          </span>
        </div>
        <div className="flex gap-6 text-sm">
          <Link to="/privacy" className="text-muted-foreground hover:text-foreground">Privacy Policy</Link>
          <Link to="/mission" className="text-muted-foreground hover:text-foreground">Zuup Mission</Link>
        </div>
      </div>
    </footer>
  );
}

export { CAL_URL };
