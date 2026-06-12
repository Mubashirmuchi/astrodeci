import type { APIRoute } from "astro";
import { getCollection } from "astro:content";

const SITE = "https://deciphi.com";

function url(path: string, lastmod?: string) {
  return `
  <url>
    <loc>${SITE}${path}</loc>${lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : ""}
    <changefreq>weekly</changefreq>
  </url>`;
}

export const GET: APIRoute = async () => {
  const blogs = await getCollection("blog", (e) => !e.data.draft);
  const services = await getCollection("services");

  const staticPages = [
    "/en/", "/ar/",
    "/en/services/", "/ar/services/",
    "/en/blog/", "/ar/blog/",
    "/en/contact/", "/ar/contact/",
  ];

  const blogUrls = blogs.map((p) =>
    url(`/${p.data.lang}/blog/${p.data.sharedSlug}/`, p.data.pubDate.toISOString().split("T")[0])
  );

  const serviceUrls = services.map((s) =>
    url(`/${s.data.lang}/services/${s.data.sharedSlug}/`)
  );

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${staticPages.map((p) => url(p)).join("")}
${blogUrls.join("")}
${serviceUrls.join("")}
</urlset>`;

  return new Response(body, {
    headers: { "Content-Type": "application/xml" },
  });
};
