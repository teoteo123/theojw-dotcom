import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ds/Button";
import { PageSchema } from "@/components/site/PageSchema";
import { JsonLd } from "@/components/site/JsonLd";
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
    <div className="wrap page">
      <div>
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link> / <Link href="/services">Services</Link> / <span aria-current="page">{service.label}</span>
        </nav>
        <h1 className="hero__h1">{service.headline}</h1>
        <p className="hero__lead">{service.detail}</p>
      </div>
      <section className="split section">
        <h2 className="shead__t">What your scope can include</h2>
        <div>
          <ul>{service.deliverables.map((item) => <li key={item}>{item}</li>)}</ul>
          <p>{service.approach}</p>
          <Button href="/contact">Discuss your project</Button>
        </div>
      </section>
      <section className="split section">
        <h2 className="shead__t">Past work</h2>
        <div>
          <p>{service.evidence}</p>
          <Link href={service.evidenceHref}>{service.evidenceLink}</Link>
        </div>
      </section>
      <section className="split section">
        <h2 className="shead__t">Other services</h2>
        <nav className="link-list" aria-label="Other services">
          {SERVICES.filter((s) => s.key !== service.key).map((s) => (
            <Link key={s.key} href={`/services/${s.slug}`}>{s.label}</Link>
          ))}
        </nav>
      </section>
    </div>
  </>;
}
