import type { Metadata } from "next";
import { Button } from "@/components/ds/Button";
import { Badge } from "@/components/ds/Badge";
import { Card } from "@/components/ds/Card";
import { SectionHead } from "@/components/site/SectionHead";
import { SERVICES } from "@/data/services";
import { PROJECTS } from "@/data/projects";
import { SITE_DESCRIPTION, SITE_NAME } from "@/data/site";
import { pageMeta } from "@/lib/metadata";

export const metadata: Metadata = pageMeta({
  title: SITE_NAME,
  absoluteTitle: "Theo Wallace | Freelance web developer in Raleigh, NC",
  description: SITE_DESCRIPTION,
  path: "/",
});

const PROCESS = [
  ["01", "Scope", "You show me the problem. We agree on the scope, cost, and timeline before the build starts."],
  ["02", "Build", "You see working progress, hear about blockers early, and have a chance to give feedback."],
  ["03", "Handover", "You get the code, setup notes, and a walkthrough. We can discuss further support if you need it."],
];

export default function Home() {
  return (
    <>
      <section className="wrap hero">
        <Badge tone="success" dot>
          Available for new work
        </Badge>
        <h1 className="hero__h1">Build the tools your business needs to keep moving.</h1>
        <p className="hero__lead">
          Work with Theo Wallace, a freelance software engineer based in Raleigh, NC.
          You can bring me a website to build, tools to connect, or a repetitive process to improve.
          My experience comes from client web work, building P.S., and software engineering internships.
        </p>
        <div className="hero__cta">
          <Button size="lg" iconRight="arrow-right" href="/contact">
            Talk about your project
          </Button>
          <Button size="lg" variant="secondary" href="/services">
            See what I do
          </Button>
        </div>
      </section>

      <section className="wrap section">
        <SectionHead
          eyebrow="Services"
          title="Make your next project easier to get moving."
          aside={
            <Button variant="link" href="/services">
              All services
            </Button>
          }
        />
        <div className="g3">
          {SERVICES.map((s, i) => (
            <Card
              key={s.key}
              eyebrow={String(i + 1).padStart(2, "0") + " / " + s.label}
              title={s.headline}
              padding="md"
              interactive
              href={`/services/${s.slug}`}
            >
              {s.detail}
            </Card>
          ))}
          <Card variant="accent" padding="md" title="Start with the problem you have">
            Tell me what you are trying to build or what keeps slowing you down. You do not need to know the technical answer to start.
            <div style={{ marginTop: "var(--space-7)" }}>
              <Button size="sm" variant="secondary" href="/contact">
                Describe the problem
              </Button>
            </div>
          </Card>
        </div>
      </section>

      <section className="wrap section">
        <div className="split">
          <div>
            <div className="shead__k">How it works</div>
            <h2 className="shead__t" style={{ marginTop: "var(--space-5)" }}>
              Agree on the work before the build starts.
            </h2>
          </div>
          <div className="rlist">
            {PROCESS.map(([n, t, d]) => (
              <div className="rlist__row" key={n}>
                <div className="rlist__n">{n}</div>
                <div>
                  <div className="rlist__t">{t}</div>
                  <div className="rlist__d">{d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap section">
        <SectionHead
          eyebrow="Selected work"
          title="Recent projects."
          aside={
            <Button variant="link" href="/work">
              All work
            </Button>
          }
        />
        <div className="g3">
          {PROJECTS.slice(0, 3).map((p) => (
            <Card key={p.key} padding="md" title={p.title} eyebrow={p.role + " · " + p.period} interactive href="/work">
              {p.description}

            </Card>
          ))}
        </div>
      </section>

      <section className="wrap section--tight">
        <div className="band">
          <div className="split" style={{ alignItems: "end" }}>
            <div>
              <h2 className="band__h">Tell me what is not working.</h2>
              <p className="band__p">Tell me what you need and what you have tried. I will let you know where my experience fits.</p>
            </div>
            <div style={{ display: "flex", gap: "var(--space-5)", justifyContent: "flex-end", flexWrap: "wrap" }}>
              <Button size="lg" variant="inverse" iconRight="arrow-right" href="/contact">
                Talk about your project
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
