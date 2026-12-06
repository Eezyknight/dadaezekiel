import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";

const work: { title: string; outlet: string; kind: string; year: string; excerpt: string; to?: string; link?: string }[] = [
  {
    title: "What Is Customer Journey Analytics and How It Impacts Your Business",
    outlet: "Self-Published",
    kind: "Product-Focused Blog",
    year: "2026",
    excerpt:
      "A practical guide to customer journey analytics, its business benefits, five implementation questions, and real-world examples from Coca-Cola, Spotify, and Starbucks.",
    to: "/articles/customer-journey-analytics",
  },
  {
    title: "Four AML Fines: What 2025-2026 Enforcement Actions Reveal",
    outlet: "Self-Published",
    kind: "Case Study",
    year: "2026",
    excerpt:
      "Four AML enforcement cases from UBS, Canaccord Genuity, UBS Financial Services, and OKX — what each failed to detect and what could have been done differently.",
    to: "/articles/aml-fines-weak-verification",
  },
  {
    title: "Is AI going to kill SaaS? The rise of AI software agents",
    outlet: "Self-Published",
    kind: "Thought Leadership",
    year: "2026",
    excerpt:
      "A thought-provoking examination of how AI software agents are challenging traditional SaaS models and redefining what businesses expect from software.",
    to: "/articles/is-ai-going-to-kill-saas",
  },
  {
    title: "Best OnlyFans Search Engines & Finders in 2026: Which Tools Actually Work",
    outlet: "ClarityVerify",
    kind: "Product-Focused Blog",
    year: "2026",
    excerpt:
      "OnlyFans has no built-in search, so finding a specific creator is harder than it should be. A hands-on look at the third-party finder tools that actually work in 2026.",
    link: "https://blog.clarityverify.com/onlyfans-search-engines-finders/",
  },
  {
    title: "Reverse Email Lookup",
    outlet: "ClarityVerify",
    kind: "Website & Brand Copy",
    year: "2026",
    excerpt:
      "Search an email address to uncover the names, phone numbers, and other information connected to it — and get a clearer picture of who you're dealing with online.",
    link: "https://www.clarityverify.com/reverse-email-lookup",
  },
  {
    title: "Identity Verification Was Built for Humans. Agentic Commerce Changes the Equation",
    outlet: "Self-Published",
    kind: "Thought Leadership",
    year: "2026",
    excerpt:
      "AI shopping agents now transact on behalf of humans. Why traditional identity verification falls short, and how Know Your Agent (KYA) can close the gap.",
    to: "/articles/know-your-agent-agentic-commerce",
  },
  {
    title: "How Businesses Can Catch Deepfake Fraud Before It Becomes a Bigger Problem",
    outlet: "Self-Published",
    kind: "Product-Focused Blog",
    year: "2026",
    excerpt:
      "Why selfie and liveness checks alone no longer stop deepfakes, and how layered identity verification catches fraud before it grows.",
    to: "/articles/catch-deepfake-fraud-layered-identity-verification",
  },
  {
    title: "Pig Butchering Scams Explained: 4 Red Flags and 4 Controls",
    outlet: "Self-Published",
    kind: "Educational Guide",
    year: "2026",
    excerpt:
      "A six-stage scam playbook, three real victim stories, four red flags, and four practical controls platforms can use to curb pig butchering scams.",
    to: "/articles/pig-butchering-scams-identity-verification",
  },
];

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: "Ezekiel Dada — SaaS & Finance Writer" },
      {
        name: "description",
        content:
          "I write for the companies building the software and financial products individuals & businesses depend on. That includes SaaS platforms, financial compliance tools, and fraud prevention solutions.",
      },
      { property: "og:title", content: "Selected Work — Ezekiel Dada" },
      {
        property: "og:description",
        content:
          "I write for the companies building the software and financial products individuals & businesses depend on. That includes SaaS platforms, financial compliance tools, and fraud prevention solutions.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://dadaezekiel.lovable.app/work" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://dadaezekiel.lovable.app/work" }],
  }),
  component: WorkPage,
});

function WorkPage() {
  return (
    <div className="min-h-screen bg-background">
      <Nav />

      <main className="pt-28">
        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
          <p className="eyebrow">Selected Work</p>
          <h1 className="display-type mt-4 max-w-3xl text-4xl leading-tight sm:text-6xl">
            Pieces worth your time.
          </h1>

          <ul className="mt-14 divide-y divide-border border-y border-border">
            {work.map((w) => {
              const cardClass =
                "group grid gap-4 py-8 transition-colors hover:bg-secondary/40 sm:grid-cols-[auto_1fr] sm:gap-10 sm:px-2";
              const inner = (
                <>
                  <div className="sm:w-52">
                    <p className="eyebrow">
                      {w.kind} · {w.year}
                    </p>
                    <p className="mt-2 text-sm text-muted-foreground">{w.outlet}</p>
                  </div>
                  <div>
                    <h2 className="display-type text-2xl underline decoration-border underline-offset-4 transition-colors group-hover:text-accent group-hover:decoration-accent sm:text-3xl">
                      {w.title}
                    </h2>
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                      {w.excerpt}
                    </p>
                  </div>
                </>
              );
              if ("to" in w && w.to) {
                return (
                  <li key={w.title}>
                    <Link to={w.to} className={cardClass}>
                      {inner}
                    </Link>
                  </li>
                );
              }
              return (
                <li key={w.title}>
                  {w.link ? (
                    <a href={w.link} target="_blank" rel="noopener noreferrer" className={cardClass}>
                      {inner}
                    </a>
                  ) : (
                    <div className={cardClass}>{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="mt-14 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-secondary/40 px-6 py-3 text-sm font-medium text-foreground backdrop-blur transition-colors hover:bg-secondary"
            >
              ← Back home
            </Link>
            <a
              href="/#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.03]"
            >
              Start a project
              <span aria-hidden>→</span>
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-10 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© {new Date().getFullYear()} Ezekiel Dada. All words my own.</p>
          <nav className="flex gap-6">
            <Link to="/work" className="transition-colors hover:text-foreground">
              Work
            </Link>
            <Link to="/" className="transition-colors hover:text-foreground">
              Home
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
