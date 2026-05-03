import { createFileRoute } from "@tanstack/react-router";
import { SiteNav, SiteFooter, CAL_URL } from "@/components/SiteNav";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/mission")({
  head: () => ({
    meta: [
      { title: "Our Mission — Counseling by Zuup" },
      { name: "description", content: "We're building for students who don't have access, money, or guidance. This is why Zuup exists." },
      { property: "og:title", content: "Our Mission — Counseling by Zuup" },
      { property: "og:description", content: "Global opportunities. No gatekeeping. Real guidance for everyone." },
    ],
  }),
  component: Mission,
});

function Mission() {
  return (
    <div className="min-h-screen">
      <SiteNav />
      <main id="main" className="mx-auto max-w-3xl px-5 py-20">
        <h1 className="text-balance text-5xl font-bold tracking-tight sm:text-6xl">
          We're building for the students <span className="text-gradient-primary">no one builds for.</span>
        </h1>
        <div className="mt-10 space-y-6 text-lg leading-relaxed text-muted-foreground">
          <p>
            Counseling shouldn't cost lakhs. Opportunity shouldn't depend on your rank, your parents'
            income, or who you know. Yet for most students in India, that's exactly how it works.
          </p>
          <p>
            We started Zuup because we've lived it. We've watched brilliant, hungry people get filtered
            out — not because they weren't capable, but because no one ever showed them the door, let
            alone how to open it.
          </p>
          <p className="text-foreground">
            So we're building a different kind of counseling. Free for those who need it. Honest for
            everyone. No commissions, no loan-pushing, no university kickbacks.
          </p>
          <p>
            If you've ever felt behind — you're not. You just didn't have the right path. We're here to help you find it.
          </p>
        </div>
        <a
          href={CAL_URL}
          target="_blank"
          rel="noreferrer"
          className="btn-glow mt-12 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-primary to-primary-glow px-7 py-4 text-base font-semibold text-primary-foreground"
        >
          Talk to us <ArrowRight className="h-4 w-4" />
        </a>
      </main>
      <SiteFooter />
    </div>
  );
}
