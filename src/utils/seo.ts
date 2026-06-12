import type { Lang } from "../i18n";

const SITE_URL = import.meta.env.PUBLIC_SITE_URL ?? "https://deciphi.com";
const SITE_NAME = "Deciphi";

interface SeoMetaInput {
  title: string;
  description: string;
  lang: Lang;
  path: string;
  image?: string;
  type?: "website" | "article";
  noindex?: boolean;
}

export interface SeoMeta {
  title: string;
  description: string;
  canonical: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  ogUrl: string;
  ogType: string;
  twitterCard: string;
  twitterTitle: string;
  twitterDescription: string;
  twitterImage: string;
  hreflangEn: string;
  hreflangAr: string;
  hreflangDefault: string;
  noindex: boolean;
}

export function buildSeoMeta(input: SeoMetaInput): SeoMeta {
  const { title, description, lang, path, image, type = "website", noindex = false } = input;

  const canonical = `${SITE_URL}${path}`;
  const alternatePath = path.replace(`/${lang}/`, `/${lang === "en" ? "ar" : "en"}/`);
  const hreflangEn = path.replace(`/${lang}/`, "/en/");
  const hreflangAr = path.replace(`/${lang}/`, "/ar/");
  const ogImage = image ? `${SITE_URL}${image}` : `${SITE_URL}/images/og-default.jpg`;
  const fullTitle = `${title} | ${SITE_NAME}`;

  return {
    title: fullTitle,
    description,
    canonical,
    ogTitle: fullTitle,
    ogDescription: description,
    ogImage,
    ogUrl: canonical,
    ogType: type,
    twitterCard: "summary_large_image",
    twitterTitle: fullTitle,
    twitterDescription: description,
    twitterImage: ogImage,
    hreflangEn: `${SITE_URL}${hreflangEn}`,
    hreflangAr: `${SITE_URL}${hreflangAr}`,
    hreflangDefault: `${SITE_URL}${hreflangEn}`,
    noindex,
  };
}

interface OrganizationSchemaInput {
  lang: Lang;
}

export function buildOrganizationSchema({ lang }: OrganizationSchemaInput) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: `${SITE_URL}/${lang}/`,
    logo: `${SITE_URL}/images/logo.png`,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: "hello@deciphi.com",
      availableLanguage: ["English", "Arabic"],
    },
    sameAs: [
      "https://twitter.com/deciphi",
      "https://linkedin.com/company/deciphi",
    ],
  };
}

export function buildWebSiteSchema({ lang }: { lang: Lang }) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    url: `${SITE_URL}/${lang}/`,
    name: SITE_NAME,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/${lang}/blog/?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function buildArticleSchema({
  title,
  description,
  pubDate,
  updatedDate,
  author,
  image,
  url,
}: {
  title: string;
  description: string;
  pubDate: Date;
  updatedDate?: Date;
  author: string;
  image: string;
  url: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    image: `${SITE_URL}${image}`,
    author: { "@type": "Person", name: author },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/images/logo.png` },
    },
    datePublished: pubDate.toISOString(),
    dateModified: (updatedDate ?? pubDate).toISOString(),
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
  };
}

export function buildFaqSchema(faq: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function buildBreadcrumbSchema(
  items: { name: string; url: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
