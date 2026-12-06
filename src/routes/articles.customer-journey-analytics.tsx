import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Nav } from "@/components/site/Nav";
import heroImg from "@/assets/customer-journey-analytics-hero.jpg.asset.json";
import processImg from "@/assets/customer-journey-analytics-process.jpg.asset.json";

const TITLE = "What Is Customer Journey Analytics and How It Impacts Your Business";
const DESCRIPTION =
  "Learn how customer journey analytics connects customer touchpoints, reduces friction, improves personalization, and helps businesses make better decisions.";
const URL = "https://dadaezekiel.lovable.app/articles/customer-journey-analytics";

export const Route = createFileRoute("/articles/customer-journey-analytics")({
  head: () => ({
    meta: [
      { title: `${TITLE} — Ezekiel Dada` },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "article" },
      { property: "og:url", content: URL },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: URL }],
  }),
  component: ArticlePage,
});

function A({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="underline decoration-border underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
    >
      {children}
    </a>
  );
}

const H2 = ({ children }: { children: ReactNode }) => (
  <h2 className="display-type pt-8 text-2xl text-foreground sm:text-3xl">{children}</h2>
);

const H3 = ({ children }: { children: ReactNode }) => (
  <h3 className="display-type pt-4 text-xl text-foreground">{children}</h3>
);

function ArticlePage() {
  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <main className="pt-28">
        <article className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
          <p className="eyebrow">Product-Focused Blog · 2026</p>
          <h1 className="display-type mt-4 text-4xl leading-tight sm:text-5xl">{TITLE}</h1>
          <p className="mt-5 text-sm text-muted-foreground">By Ezekiel Dada</p>

          <figure className="mt-8">
            <img
              src={heroImg.url}
              alt="Customer journey analytics: separate channels merge into one gold path that rises to a checkmark."
              className="w-full rounded-lg border border-border"
            />
          </figure>

          <div className="mt-12 space-y-6 text-base leading-relaxed text-muted-foreground">
            <p>
              Marketing says the campaign worked. Sales says leads dried up. Support says checkout is a mess. All three
              are right, but none of them can see the whole customer behavior.
            </p>
            <p>That blind spot is where revenue leaks.</p>
            <p>
              Some customers discover your business through social media ads, others through search engines or
              referrals, while some may be through blog posts or email campaigns. From there, they may visit your
              website, go through your product pages, or contact customer support before finally buying.
            </p>
            <p>Track these interactions separately and you lose the data that explains why customers buy or leave.</p>
            <p>
              Customer journey analytics connects these fragments, helping you decide what drives conversions, where
              customers encounter friction, and which experiences need improvement.
            </p>
            <p>
              This piece explains what it is, how it works, five questions to ask your team before you spend a dollar on
              it, and real-life examples.
            </p>

            <H2>What is customer journey analytics?</H2>
            <p>
              Customer journey analytics is a data-driven approach that businesses use to understand how customers move
              between different channels and touchpoints. This includes how they discover your brand, evaluate your
              offerings, make purchases, and use your products or services.
            </p>
            <p>
              Rather than examining each customer action in isolation, this analytics looks at the sequence of events
              over time and how these events influence decisions.
            </p>

            <H3>Customer journey analytics vs. customer journey mapping</H3>
            <p>These two are quite similar, but they serve different purposes.</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-border text-foreground">
                    <th className="py-3 pr-4 font-semibold">Difference</th>
                    <th className="py-3 pr-4 font-semibold">Customer journey mapping</th>
                    <th className="py-3 font-semibold">Customer journey analytics</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border align-top">
                    <th className="py-3 pr-4 font-medium text-foreground">Purpose</th>
                    <td className="py-3 pr-4">Visualizes the stages customers move through</td>
                    <td className="py-3">Measures the paths customers actually take</td>
                  </tr>
                  <tr className="border-b border-border align-top">
                    <th className="py-3 pr-4 font-medium text-foreground">Data</th>
                    <td className="py-3 pr-4">Research and team input</td>
                    <td className="py-3">Behavior data from every channel</td>
                  </tr>
                  <tr className="border-b border-border align-top">
                    <th className="py-3 pr-4 font-medium text-foreground">Question it answers</th>
                    <td className="py-3 pr-4">What should the experience look like, and where might it hurt?</td>
                    <td className="py-3">Where do customers convert, stall, or leave?</td>
                  </tr>
                  <tr className="border-b border-border align-top">
                    <th className="py-3 pr-4 font-medium text-foreground">Output</th>
                    <td className="py-3 pr-4">A visual map of stages and pain points</td>
                    <td className="py-3">Conversion, delay, or drop-off numbers across paths</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>Use the map to form hypotheses. Use the analytics to test them.</p>
            <p>
              A journey map <A href="https://www.nngroup.com/articles/journey-mapping-101/">visualizes the process a person goes through to reach a goal</A>.
              Journey analytics, by contrast, measures what customers actually do.
            </p>

            <H2>Benefits of customer journey analytics for businesses</H2>
            <p>Here are three important benefits of incorporating customer journey data analytics in your business:</p>
            <ul className="list-disc space-y-3 pl-6">
              <li>
                <strong className="text-foreground">Reducing customer churn and friction:</strong> Customers may
                abandon a purchase, stop using a product, or cancel a subscription when they encounter problems. User
                journey analytics help identify these patterns so you can fix them before they escalate.
              </li>
              <li>
                <strong className="text-foreground">Improving personalization and messaging relevance:</strong>{" "}
                <A href="https://www.mckinsey.com/capabilities/growth-marketing-and-sales/our-insights/the-value-of-getting-personalization-right-or-wrong-is-multiplying">
                  71% of customers expect personalized interactions
                </A>
                . Understanding where customers are in their journey will help you deliver more relevant messages. For
                example, a visitor researching product features gets an educational guide, and someone who asked for
                proof gets a case study.
              </li>
              <li>
                <strong className="text-foreground">Optimizing channel spend and marketing ROI:</strong> Advertising,
                website, and CRM data are often stored separately, which makes it difficult for marketing teams to
                determine which channels contribute more to revenue. Customer journey analytics connects these datasets
                to evaluate how different channels contribute to revenue.
              </li>
            </ul>

            <H2>How customer journey analytics works, and five questions to ask your team</H2>
            <p>Implementing a customer journey analytics solution involves both strategic planning and technical execution.</p>
            <p>The following five steps provide a practical framework.</p>
            <figure className="my-10">
              <img
                src={processImg.url}
                alt="Five-step customer journey analytics process: set a goal, define metrics, match identities, centralize data, then analyze and act."
                className="mx-auto w-full rounded-lg border border-border"
              />
            </figure>

            <H3>Align journey metrics with business objectives</H3>
            <p>
              Tracking every available interaction without a clear objective produces large amounts of data that take a
              lot of time to manually assess. What you should do instead is to write the business outcome you want your
              customer journey data analytics to achieve (e.g., reduce churn, increase conversion, smarter budgeting,
              etc.).
            </p>
            <p>
              For example, if your focus is to reduce churn, examine the behaviors that precede customers’ cancellation.
              And if your aim is to increase conversions, check why visitors leave before completing checkout.
            </p>
            <p>Question to ask: What outcome is this work supposed to achieve?</p>

            <H3>Identify key stages and core metrics to track</H3>
            <p>
              Map the <A href="https://www.coursera.org/articles/customer-journey">major stages of the customer journey</A>{" "}
              (awareness, consideration, purchase, retention &amp; advocacy) and determine which metrics matter at each
              stage. Connect each stage to a measurable objective and identify the interactions that help explain
              customer progress or abandonment.
            </p>
            <p>
              The stages can vary depending on your business type. A mobile application, for example, may prioritize
              installation, account creation, activation, and ongoing engagement. Whereas an e-commerce store may
              prioritize product discovery, adding items to cart, checkout &amp; payment, order fulfilment, and
              post-purchase engagement.
            </p>
            <p>Question to ask: What metric are we checking per stage to be sure the journey analytics is working?</p>

            <H3>Collect and unify data across all touchpoints</H3>
            <p>
              Customer journey analytics often involves identity resolution, because one customer can leave data across
              several channels. This means you would have to gather data from different sources, such as websites,
              mobile apps, email campaigns, CRM systems, and support platforms.
            </p>
            <p>
              A typical case: someone clicks an ad on their phone, researches the product on a laptop, and later contacts
              support. You can use matching keys such as a login ID or email to tie those records to one profile.{" "}
              <A href="https://www.twilio.com/docs/segment/unify/identity-resolution">Twilio Segment Identity Resolution</A>,
              for example, can help link device IDs, emails, cookie IDs, and custom IDs into a single profile.
            </p>
            <p>Question to ask: Can we tell that the person who clicked the ad and the person who called support are the same customer?</p>

            <H3>Integrate data into a central store for analytics</H3>
            <p>
              Transfer the collected data into a central location, such as a data warehouse like Snowflake or Google
              BigQuery. This approach helps your teams to query the data together and work with consistent datasets
              instead of repeatedly exporting information from individual platforms.
            </p>
            <p>
              For example, your company’s marketers and analysts can combine forces to investigate how marketing
              strategies and customers’ interactions relate to the sales pipeline. They can then link this with
              noticeable patterns that influenced revenue.
            </p>
            <p>Question to ask: Where will the unified data be kept, and can every team access it?</p>

            <H3>Analyze, attribute, and visualize the journey</H3>
            <p>
              After gathering the data, examine it to identify common customer paths, conversion patterns, and points
              where people drop off. Trace the sequence of interactions customers follow before reaching an outcome and
              check how different touchpoints contribute to conversions.
            </p>
            <p>
              Finally, turn your findings into customer journey maps, funnel charts, dashboards, and behavioral flow
              diagrams that stakeholders can act on. Use heatmaps and session recordings to show why customers hesitate,
              not just where they leave.
            </p>
            <p>Question to ask: Who will act on what we find, and how soon?</p>

            <H2>Real-life examples of customer journey analytics</H2>
            <p>
              The following customer journey analytics examples illustrate what some organizations have gained from
              seeing customers’ journeys end-to-end.
            </p>

            <H3>Coca-Cola: Using real-time data to reduce cart abandonment</H3>
            <p>
              <A href="https://business.adobe.com/customer-success-stories/coca-cola-case-study-personalization.html">Coca-Cola en tu Hogar (CCETH)</A>,
              the company’s e-commerce platform in Latin America, faced a common customer journey problem: cart
              abandonment.
            </p>
            <p>
              Its system sometimes took up to 48 hours to show whether a customer had completed checkout. By then, the
              opportunity to bring an interested shopper back could have passed.
            </p>
            <p>
              To address this, Coca-Cola connected its data sources to make customer activity available in real time. It
              could now identify shoppers who had not completed checkout within an hour and send them personalized email
              reminders.
            </p>
            <p>This led to a 36% rise in email open rates, a 21% rise in click-through rates, and an 8.5% rise in conversion rates.</p>

            <H3>Spotify: Understanding subscription cancellations</H3>
            <p>
              A <A href="https://www.dofeelthink.com/case-studies/2019/1/14/reaching-a-target-audience-a5lbc">study of why younger Spotify listeners move between Premium and Free plans</A>{" "}
              was conducted.
            </p>
            <p>
              Its case study revealed financial constraints as the major cause. Many young users don’t have a steady
              income, so they switch plans with their monthly finances.
            </p>
            <p>
              Another top reason was subscription fatigue: users pay for several services, including streaming video
              and Amazon Prime, prompting them to cut out Spotify Premium.
            </p>
            <p>
              The suggested fixes were annual subscription gifting to family &amp; friends and bundling Spotify with
              other services. This spread out the costs to a larger number of people.
            </p>

            <H3>Starbucks: Improving customers’ experience</H3>
            <p>
              An <A href="https://inviqa.com/case-studies/starbucks">analysis of Starbucks’ customer journey flow</A>{" "}
              found problems across its mobile app and in-store experience.
            </p>
            <p>The research included a survey of over 15,000 customers. It uncovered 94 pain points and 91 opportunities for improvement.</p>
            <p>One of the pain points is that 70% of customers like to customize their drinks, but the app didn’t offer the option to add favorites.</p>
            <p>After the app was rebuilt around the findings, Starbucks recorded a 67% increase in rewards sign-ups and a 48% rise in customer engagement.</p>

            <H2>FAQs</H2>
            <H3>How is analytics used in the customer journey?</H3>
            <p>
              Businesses use it to join data from every channel customers interact with, trace the paths they take, and
              find where they convert, stall, or leave. Those points are then fixed, starting with the ones that cost
              the most revenue.
            </p>
            <H3>What are some examples of customer journey analytics software?</H3>
            <ul className="list-disc space-y-2 pl-6">
              <li>Contentsquare: it pairs journey analysis with session replay and heatmaps.</li>
              <li>Fullstory: a behavioral data platform with video-like replay of real user sessions.</li>
              <li>Adobe Customer Journey Analytics: it analyzes cross-channel data from Adobe Experience Platform.</li>
            </ul>

            <H2>Conclusion</H2>
            <p>
              Marketing, sales, and support will keep telling three different stories until someone connects them.
              Customer journey analytics is the connecting tool.
            </p>
            <p>
              Start with one journey and one metric. Then put the five questions to your team. The fastest leaks are
              usually the ones nobody was looking at.
            </p>
          </div>

          <div className="mt-16 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link
              to="/work"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-secondary/40 px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
            >
              ← Back to work
            </Link>
            <a
              href="/#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.03]"
            >
              Start a project <span aria-hidden>→</span>
            </a>
          </div>
        </article>
      </main>
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-10 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© {new Date().getFullYear()} Ezekiel Dada. All words my own.</p>
          <nav className="flex gap-6">
            <Link to="/work" className="transition-colors hover:text-foreground">Work</Link>
            <Link to="/" className="transition-colors hover:text-foreground">Home</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}