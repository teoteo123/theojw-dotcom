import Link from "next/link";
import { PageSchema } from "@/components/site/PageSchema";
import { SERVICES } from "@/data/services";

export default function ServicesPage() {
  return (
    <>
      <PageSchema name="Services" path="/services" type="CollectionPage" />
      <div className="wrap page">
        <h1 className="hero__h1">Services</h1>
        {SERVICES.map((service) => (
          <section className="split section" key={service.key}>
            <h2 className="entry-title">
              <Link href={`/services/${service.slug}`}>{service.label}</Link>
            </h2>
            <p>{service.detail}</p>
          </section>
        ))}
        <p>
          If your project spans several services, <Link href="/contact">tell me what you need</Link> and
          we’ll decide where to start.
        </p>
      </div>
    </>
  );
}
