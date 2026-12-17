import type { Metadata } from "next";
import Image from "next/image";
import { Icon } from "@/components/ds/Icon";
import { PageSchema } from "@/components/site/PageSchema";
import { FREELANCE_SITES } from "@/data/projects";
import { pageMeta } from "@/lib/metadata";

export const metadata: Metadata = pageMeta({
  title: "Freelance web portfolio",
  description:
    "Visit the websites Theo Wallace built for Chicora Tours, Charleston marketing studio The Offering, and artist Jack Nelson, and see how each one works.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <>
      <PageSchema name="Freelance web portfolio" path="/portfolio" type="CollectionPage" />
      <div className="wrap page">
        <h1 className="hero__h1">Freelance web portfolio</h1>
        <ul className="portfolio">
          {FREELANCE_SITES.map((site) => (
            <li key={site.key} id={site.key} className="split section portfolio__item">
              <div className="portfolio__identity">
                <Image
                  className="portfolio__logo"
                  src={site.logo}
                  width={96}
                  height={96}
                  alt=""
                />
                <div>
                  <h2 className="entry-title">{site.title}</h2>
                  <a href={site.href}>
                    {new URL(site.href).hostname.replace(/^www\./, "")} <Icon name="arrow-up-right" />
                  </a>
                </div>
              </div>
              <p>{site.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
