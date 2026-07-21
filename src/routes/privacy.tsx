import { createFileRoute } from "@tanstack/react-router";
import { SiteNav, SiteFooter } from "@/components/SiteNav";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Counseling by Zuup" },
      { name: "description", content: "Our simple, student-first privacy policy. No data selling, no spam — ever." },
      { property: "og:title", content: "Privacy Policy — Counseling by Zuup" },
      { property: "og:description", content: "No data selling. No spam. Student-first safety." },
    ],
  }),
  component: Privacy,
});

function Privacy() {
  return (
    <div className="min-h-screen">
      <SiteNav />
      <main id="main" className="mx-auto max-w-3xl px-5 py-20">
        <p className="eyebrow">Privacy</p>
        <h1 className="font-display mt-4 text-5xl font-semibold tracking-tight">Privacy Policy</h1>
        <p className="mt-4 text-muted-foreground">Short and honest. The way it should be.</p>
        <div className="mt-10 space-y-6 text-lg text-muted-foreground">
          <Item title="No data selling">We never sell, rent, or share your personal information with third parties for marketing.</Item>
          <Item title="No spam">We won't flood your inbox. Communication is purposeful and infrequent.</Item>
          <Item title="Communication only">Any data you share is used solely to help us guide you better — nothing else.</Item>
          <Item title="Student-first safety">We treat your information with the same care we'd want for ourselves.</Item>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

function Item({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-border bg-card p-6">
      <h2 className="text-xl font-semibold text-foreground">{title}</h2>
      <p className="mt-2">{children}</p>
    </div>
  );
}
