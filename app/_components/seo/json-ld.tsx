const SITE_URL = "https://hydrogen.technology";

type JsonLDProps<T> = { data: T };

function JsonLD<T>({ data }: JsonLDProps<T>) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function OrganizationLD() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Hydrogen Technologies",
    alternateName: "HT",
    url: SITE_URL,
    logo: `${SITE_URL}/icon`,
    description:
      "An engineering practice for organisations operating at the edges of complexity. Software, AI, infrastructure, and the architecture of intelligent operations.",
    foundingDate: "2026",
    email: "studio@hydrogen.technology",
    address: [
      {
        "@type": "PostalAddress",
        addressLocality: "Lagos",
        addressCountry: "NG",
      },
      {
        "@type": "PostalAddress",
        addressLocality: "London",
        addressCountry: "GB",
      },
      {
        "@type": "PostalAddress",
        addressLocality: "New York",
        addressCountry: "US",
      },
      {
        "@type": "PostalAddress",
        addressLocality: "Singapore",
        addressCountry: "SG",
      },
    ],
    sameAs: [],
  };
  return <JsonLD data={data} />;
}

type ArticleLDProps = {
  headline: string;
  description: string;
  path: string;
  publishedYear?: string;
};

export function ArticleLD({ headline, description, path, publishedYear }: ArticleLDProps) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    url: `${SITE_URL}${path}`,
    mainEntityOfPage: `${SITE_URL}${path}`,
    image: `${SITE_URL}/opengraph-image`,
    datePublished: publishedYear ? `${publishedYear.slice(0, 4)}-01-01` : undefined,
    author: {
      "@type": "Organization",
      name: "Hydrogen Technologies",
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: "Hydrogen Technologies",
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/icon` },
    },
  };
  return <JsonLD data={data} />;
}

type BreadcrumbItem = { name: string; path: string };

export function BreadcrumbLD({ items }: { items: BreadcrumbItem[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
  return <JsonLD data={data} />;
}

type SoftwareLDProps = {
  name: string;
  description: string;
  path: string;
  version?: string;
};

export function SoftwareApplicationLD({ name, description, path, version }: SoftwareLDProps) {
  const data = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name,
    description,
    url: `${SITE_URL}${path}`,
    applicationCategory: "BusinessApplication",
    softwareVersion: version,
    operatingSystem: "Linux, macOS",
    offers: { "@type": "Offer", availability: "https://schema.org/LimitedAvailability" },
    creator: {
      "@type": "Organization",
      name: "Hydrogen Technologies",
      url: SITE_URL,
    },
  };
  return <JsonLD data={data} />;
}

export const SITE_BASE_URL = SITE_URL;
