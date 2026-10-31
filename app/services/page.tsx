"use client";

import { PageSchema } from "@/components/site/PageSchema";
import { useState } from "react";
import { Button } from "@/components/ds/Button";
import { Card } from "@/components/ds/Card";
import { Icon } from "@/components/ds/Icon";
import { Tabs } from "@/components/ds/Tabs";
import { SectionHead } from "@/components/site/SectionHead";
import { SERVICES } from "@/data/services";

export default function ServicesPage() {
  const [active, setActive] = useState(SERVICES[0].key);
  const svc = SERVICES.find((s) => s.key === active) || SERVICES[0];

  return (
    <>
      <PageSchema name="Services" path="/services" type="CollectionPage" />
      <section className="wrap hero" style={{ paddingBottom: "var(--space-11)" }}>
        <div className="shead__k">Services</div>
        <h1 className="hero__h1">Build around the way your business works.</h1>
        <p className="hero__lead">A new website, a better way to manage work, or less time spent on repetitive tasks. Tell me what you need, and we can work out a practical way forward.</p>
      </section>

      <section className="wrap" style={{ paddingBottom: "var(--section-y)" }}>
        <Tabs items={SERVICES.map((s) => ({ value: s.key, label: s.label }))} value={active} onChange={setActive} />

        <div className="split" style={{ marginTop: "var(--space-11)" }}>
          <div>
            <h2 className="shead__t">{svc.headline}</h2>
            <p style={{ font: "var(--type-body-lg)", color: "var(--text-muted)", marginTop: "var(--space-7)" }}>
              {svc.detail}
            </p>
            <div style={{ marginTop: "var(--space-7)" }}>
              <Button variant="link" href={`/services/${svc.slug}`}>Explore {svc.label.toLowerCase()}</Button>
            </div>
            <div style={{ marginTop: "var(--space-10)" }}>
              <Button iconRight="arrow-right" href="/contact">
                Talk about your project
              </Button>
            </div>
          </div>

          <div className="g2">
            <Card title="How I can help" padding="md">
              <div style={{ display: "grid", gap: "var(--space-5)", marginTop: "var(--space-5)" }}>
                {svc.deliverables.map((d) => (
                  <div key={d} style={{ display: "flex", gap: "var(--space-5)", alignItems: "flex-start" }}>
                    <span style={{ color: "var(--accent)", marginTop: 2 }}>
                      <Icon name="check" size={15} />
                    </span>
                    <span>{d}</span>
                  </div>
                ))}
              </div>
            </Card>
            <Card variant="sunken" title="What I have done" padding="md">
              <p>{svc.evidence}</p>
              <Button variant="link" href={svc.evidenceHref}>See the work</Button>
            </Card>
          </div>
        </div>
      </section>

      <section className="wrap section" style={{ paddingTop: 0 }}>
        <SectionHead eyebrow="Ways to work together" title="Find the help you need." />
        <div className="rlist">
          {SERVICES.map((s, i) => (
            <div className="rlist__row rlist__row--action" key={s.key}>
              <div className="rlist__n">{String(i + 1).padStart(2, "0")}</div>
              <div>
                <div className="rlist__t">{s.headline}</div>
                <div className="rlist__d">{s.detail}</div>
              </div>
              <Button variant="link" href={`/services/${s.slug}`}>
                Explore this service
              </Button>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
