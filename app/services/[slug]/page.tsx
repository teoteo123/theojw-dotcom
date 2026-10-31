import Link from "next/link";
import { notFound } from "next/navigation";
import { Button, Card } from "@/components/ds";
import { PageSchema } from "@/components/site/PageSchema";
import { JsonLd } from "@/components/site/JsonLd";
import { SectionHead } from "@/components/site/SectionHead";
import { SERVICES } from "@/data/services";
import { SITE_URL } from "@/data/site";
import { pageMeta } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();
  return pageMeta({ title: service.searchTitle, description: service.description, path: `/services/${slug}` });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();
  const path = `/services/${slug}`;

  return <>
    <PageSchema name={service.label} path={path} parents={[{ name: "Services", path: "/services" }]} />
    <JsonLd data={{
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${SITE_URL}${path}#service`,
      name: service.searchTitle,
      serviceType: service.label,
      description: service.detail,
      url: `${SITE_URL}${path}`,
      provider: { "@id": `${SITE_URL}/#person` },
      mainEntityOfPage: { "@id": `${SITE_URL}${path}#webpage` },
    }} />
    <section className="wrap hero">
      <nav className="shead__k" aria-label="Breadcrumb">
        <Link href="/">Home</Link> / <Link href="/services">Services</Link> / <span aria-current="page">{service.label}</span>
      </nav>
      <h1 className="hero__h1">{service.headline}</h1>
      <p className="hero__lead">{service.detail}</p>
      <p className="hero__lead">Work directly with Theo Wallace, a freelance software engineer in Raleigh, NC. Available for remote projects.</p>
      <div className="hero__cta"><Button size="lg" iconRight="arrow-right" href="/contact">Talk about your project</Button></div>
    </section>
    <section className="wrap section--tight">
      <div className="split">
        <div>
          <SectionHead eyebrow="Your project" title="Agree on a practical starting point." />
          <p>{service.approach}</p>
        </div>
        <Card title="What your scope can include" padding="lg">
          <ul>{service.deliverables.map((item) => <li key={item}>{item}</li>)}</ul>
          <p>We agree on the deliverables, cost, and timeline before work begins.</p>
        </Card>
      </div>
    </section>
    <section className="wrap section">
      <SectionHead eyebrow="Relevant experience" title="See where the experience comes from." />
      <p>{service.evidence}</p>
      <Button variant="link" href={service.evidenceHref}>See the project work</Button>
    </section>
    <section className="wrap section--tight">
      <SectionHead eyebrow="Related services" title="Connect the rest of your project." />
      <div className="g3">{SERVICES.filter((s) => s.key !== service.key).map((s) =>
        <Card key={s.key} title={s.label} href={`/services/${s.slug}`} interactive>{s.detail}</Card>
      )}</div>
    </section>
  </>;
}
