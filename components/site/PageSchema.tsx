import { SITE_URL } from "@/data/site";
import { JsonLd } from "./JsonLd";

type Crumb = { name: string; path: string };

export function PageSchema({ name, path, type = "WebPage", parents = [] }: {
  name: string;
  path: string;
  type?: "WebPage" | "ProfilePage" | "ContactPage" | "CollectionPage";
  parents?: Crumb[];
}) {
  const url = `${SITE_URL}${path}`;
  const crumbs = [{ name: "Home", path: "/" }, ...parents, { name, path }];
  return <JsonLd data={{
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": type,
        "@id": `${url}#webpage`,
        url,
        name,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#person` },
        ...(type === "ProfilePage" ? { mainEntity: { "@id": `${SITE_URL}/#person` } } : {}),
        breadcrumb: { "@id": `${url}#breadcrumbs` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumbs`,
        itemListElement: crumbs.map((crumb, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: crumb.name,
          item: `${SITE_URL}${crumb.path}`,
        })),
      },
    ],
  }} />;
}
