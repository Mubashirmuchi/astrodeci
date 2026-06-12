# CLAUDE.md — Bilingual (Arabic + English) Astro SEO Marketing Website

This file is the single source of truth for AI assistants and developers working on this project. Read it fully before touching any file.

---

## Project Overview

A bilingual **Arabic + English** marketing website built with **Astro**, targeting SEO performance across both languages. The site includes:

- A **homepage** with hero, services overview, trust signals, and CTA
- Multiple **service pages** (each fully SEO-optimised per language)
- A **dynamic blog** with tag/category filtering, pagination, and individual post pages
- Full **RTL/LTR layout switching** based on active locale
- **i18n routing** via Astro's built-in i18n or a custom locale strategy
- **Schema.org structured data** on all key pages
- Sitemap, robots.txt, and Open Graph/Twitter meta per page

---

## Tech Stack

| Layer      | Choice                                          | Notes                                            |
| ---------- | ----------------------------------------------- | ------------------------------------------------ |
| Framework  | Astro 4.x                                       | Static-first; islands for interactive components |
| Styling    | Tailwind CSS 3.x                                | RTL-aware with `rtl:` variant                    |
| Content    | Astro Content Collections                       | Blog posts and service pages as Markdown/MDX     |
| i18n       | Astro i18n routing (`/en/`, `/ar/`)             | Custom `useTranslations()` helper                |
| Components | Astro + React islands                           | Only for interactive UI (search, filter, forms)  |
| Fonts      | Google Fonts via `@astrojs/font` or self-hosted | Cairo (Arabic), Inter (English)                  |
| SEO        | `astro-seo` + custom `<SEOHead>` component      | Full OG, Twitter, canonical, hreflang            |
| Sitemap    | `@astrojs/sitemap`                              | Auto-generated, bilingual                        |
| Images     | `astro:assets` (built-in optimisation)          | WebP with `width`/`height` always set            |
| Deployment | Vercel / Netlify (static output)                | `output: 'static'` in astro.config.mjs           |

---

## Directory Structure

```
/
├── public/
│   ├── fonts/                  # Self-hosted Arabic/Latin fonts
│   ├── images/                 # Static images not processed by Astro
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.astro
│   │   │   ├── Footer.astro
│   │   │   └── MobileMenu.astro
│   │   ├── seo/
│   │   │   ├── SEOHead.astro       # Canonical, OG, Twitter, hreflang, schema
│   │   │   └── SchemaOrg.astro     # JSON-LD injector
│   │   ├── blog/
│   │   │   ├── PostCard.astro
│   │   │   ├── PostGrid.astro
│   │   │   ├── Pagination.astro
│   │   │   └── TagFilter.tsx       # React island
│   │   ├── services/
│   │   │   ├── ServiceCard.astro
│   │   │   └── ServiceHero.astro
│   │   └── ui/
│   │       ├── Button.astro
│   │       ├── Section.astro
│   │       └── ContactForm.tsx     # React island
│   ├── content/
│   │   ├── blog/
│   │   │   ├── en/                 # English blog posts (.mdx)
│   │   │   └── ar/                 # Arabic blog posts (.mdx)
│   │   ├── services/
│   │   │   ├── en/                 # English service pages (.mdx)
│   │   │   └── ar/                 # Arabic service pages (.mdx)
│   │   └── config.ts               # Content collection schemas
│   ├── i18n/
│   │   ├── index.ts                # useTranslations(), getLangFromUrl()
│   │   ├── en.ts                   # English UI strings
│   │   └── ar.ts                   # Arabic UI strings
│   ├── layouts/
│   │   ├── BaseLayout.astro        # HTML dir, lang, fonts, SEOHead slot
│   │   ├── BlogLayout.astro        # Extends Base; adds breadcrumb, toc
│   │   └── ServiceLayout.astro     # Extends Base; adds schema, FAQ
│   ├── pages/
│   │   ├── index.astro             # Redirects to /en/ or /ar/ based on browser
│   │   ├── en/
│   │   │   ├── index.astro         # English homepage
│   │   │   ├── services/
│   │   │   │   ├── index.astro     # Services listing
│   │   │   │   └── [slug].astro    # Dynamic service page
│   │   │   └── blog/
│   │   │       ├── index.astro     # Blog listing + pagination
│   │   │       ├── [slug].astro    # Blog post
│   │   │       └── tag/
│   │   │           └── [tag].astro # Tag archive
│   │   └── ar/
│   │       ├── index.astro
│   │       ├── services/
│   │       │   ├── index.astro
│   │       │   └── [slug].astro
│   │       └── blog/
│   │           ├── index.astro
│   │           ├── [slug].astro
│   │           └── tag/
│   │               └── [tag].astro
│   └── utils/
│       ├── seo.ts                  # buildSeoMeta(), buildSchemaOrg()
│       ├── blog.ts                 # getSortedPosts(), getPaginatedPosts()
│       └── services.ts             # getServiceBySlug()
├── astro.config.mjs
├── tailwind.config.mjs
├── tsconfig.json
└── CLAUDE.md                       # ← you are here
```

---

## i18n Rules

### Supported Locales

- `en` — English (LTR, default)
- `ar` — Arabic (RTL)

### URL Strategy

```
/en/               → English homepage
/ar/               → Arabic homepage
/en/services/seo   → English service page
/ar/services/seo   → Arabic service page (same slug)
/en/blog/post-slug → English blog post
/ar/blog/post-slug → Arabic blog post (same slug, translated content)
```

### BaseLayout.astro — Critical RTL Handling

```astro
---
const { lang } = Astro.props;
const dir = lang === 'ar' ? 'rtl' : 'ltr';
---
<html lang={lang} dir={dir}>
```

**Never hardcode `dir="ltr"` anywhere. Always derive from `lang` prop.**

### useTranslations Pattern

```ts
// src/i18n/index.ts
export function getLangFromUrl(url: URL): "en" | "ar" {
  const [, lang] = url.pathname.split("/");
  if (lang === "ar") return "ar";
  return "en";
}

export function useTranslations(lang: "en" | "ar") {
  return function t(key: string): string {
    return (translations[lang] as Record<string, string>)[key] ?? key;
  };
}
```

### hreflang Tags

`SEOHead.astro` must always output both:

```html
<link rel="alternate" hreflang="en" href="https://example.com/en/..." />
<link rel="alternate" hreflang="ar" href="https://example.com/ar/..." />
<link rel="alternate" hreflang="x-default" href="https://example.com/en/..." />
```

---

## Content Collections

### Blog Schema (`src/content/config.ts`)

```ts
const blogSchema = z.object({
  title: z.string(),
  description: z.string().max(160), // for meta description
  pubDate: z.date(),
  updatedDate: z.date().optional(),
  author: z.string(),
  tags: z.array(z.string()),
  image: z.object({
    src: z.string(),
    alt: z.string(),
  }),
  draft: z.boolean().default(false),
  lang: z.enum(["en", "ar"]),
  slug: z.string(), // shared slug across languages
});
```

### Service Schema

```ts
const serviceSchema = z.object({
  title: z.string(),
  description: z.string().max(160),
  shortDescription: z.string().max(80),
  icon: z.string(), // icon name or SVG path
  order: z.number(), // display order on listing page
  featured: z.boolean().default(false),
  lang: z.enum(["en", "ar"]),
  slug: z.string(),
  faq: z
    .array(
      z.object({
        question: z.string(),
        answer: z.string(),
      }),
    )
    .optional(),
});
```

---

## SEO Rules (Non-Negotiable)

Every page rendered by this site MUST include the following. Missing any of these is a bug.

### Required Meta Per Page

- `<title>` — unique, includes primary keyword, under 60 chars
- `<meta name="description">` — 120–155 chars, includes keyword naturally
- `<link rel="canonical">` — always absolute URL with correct locale prefix
- `<meta property="og:title">` / `og:description` / `og:image` / `og:url`
- `<meta name="twitter:card">` / `twitter:title` / `twitter:description` / `twitter:image`
- `hreflang` tags for both locales (see above)
- `<meta name="robots" content="index, follow">` (or `noindex` for draft posts)

### Structured Data (JSON-LD)

- **Homepage**: `Organization` + `WebSite` (with `SearchAction`)
- **Service pages**: `Service` + `FAQPage` (if FAQs present)
- **Blog posts**: `Article` + `BreadcrumbList`
- **Blog listing**: `CollectionPage`

Use `SchemaOrg.astro` to inject JSON-LD. Never inline schema in templates directly.

### Images

- Every `<img>` must have `alt` text — in the correct language
- Use `<Image>` from `astro:assets` for all content images
- OG image: 1200×630px, generate per page if possible (use `satori` or static fallback)

### Performance (Core Web Vitals)

- No render-blocking fonts — use `font-display: swap` or `preload`
- Lazy-load images below the fold with `loading="lazy"`
- Preload hero image with `<link rel="preload">`
- Keep LCP under 2.5s — measure with Lighthouse CI in CI/CD

---

## Typography & RTL Design

### Font Loading

```astro
<!-- In BaseLayout.astro <head> -->
<!-- Arabic: Cairo (supports Arabic script) -->
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700&family=Inter:wght@400;500;700&display=swap" rel="stylesheet" />
```

### Tailwind RTL Config

```js
// tailwind.config.mjs
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        arabic: ["Cairo", "sans-serif"],
        latin: ["Inter", "sans-serif"],
      },
    },
  },
};
```

### RTL-Aware Classes

```html
<!-- Use Tailwind RTL variant -->
<div class="text-left rtl:text-right">
  <div class="ml-4 rtl:ml-0 rtl:mr-4">
    <div class="pl-6 rtl:pl-0 rtl:pr-6">
      <!-- Font switching by lang -->
      <html lang="ar" class="font-arabic">
        <html lang="en" class="font-latin"></html>
      </html>
    </div>
  </div>
</div>
```

**Rule**: Never use `ml-`, `mr-`, `pl-`, `pr-` without the `rtl:` mirror. Use `ms-` (margin-start) and `me-` (margin-end) where Tailwind supports logical properties.

---

## Blog System

### Pagination

- Default: 9 posts per page
- URL pattern: `/en/blog/` (page 1), `/en/blog/page/2/`
- Generate all pages statically via `getStaticPaths()`

### Tag Archives

- Tags are defined in frontmatter as an array
- Tag archive URL: `/en/blog/tag/seo/`
- Tag slugs must be URL-safe (lowercase, hyphenated) — enforce in schema with `.transform()`

### Draft Posts

- `draft: true` in frontmatter = excluded from build in production
- Visible in `dev` mode only
- Never appear in sitemap

### Blog Utilities

```ts
// src/utils/blog.ts
export async function getSortedPosts(lang: "en" | "ar") {
  const posts = await getCollection(
    "blog",
    (entry) => entry.data.lang === lang && !entry.data.draft,
  );
  return posts.sort(
    (a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime(),
  );
}
```

---

## Service Pages

- Each service has a shared `slug` (e.g., `seo-audit`) with an `en` and `ar` version in content collections
- Service pages use `ServiceLayout.astro` which adds FAQ schema automatically if `faq` array is present
- Each service page CTA links to the contact form (`/en/contact/` or `/ar/contact/`)
- Services listing page at `/en/services/` shows cards sorted by `order` field

---

## Forms & Interactivity

- Contact form is a **React island** (`ContactForm.tsx`) with client-side validation
- Form submissions go to a serverless function or third-party (Formspree / EmailJS / Resend)
- No form should submit without honeypot field for spam protection
- All form labels and error messages must be translated via i18n strings

---

## Astro Config Reference

```js
// astro.config.mjs
import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import mdx from "@astrojs/mdx";

export default defineConfig({
  site: "https://yourdomain.com",
  output: "static",
  integrations: [
    tailwind(),
    react(),
    mdx(),
    sitemap({
      i18n: {
        defaultLocale: "en",
        locales: {
          en: "en",
          ar: "ar",
        },
      },
    }),
  ],
  i18n: {
    defaultLocale: "en",
    locales: ["en", "ar"],
    routing: {
      prefixDefaultLocale: true, // /en/ prefix always present
    },
  },
});
```

---

## Environment Variables

```
# .env
PUBLIC_SITE_URL=https://yourdomain.com
PUBLIC_FORMSPREE_ID=xyzabc          # or your form endpoint
PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXX # Google Analytics 4
PUBLIC_GTM_ID=GTM-XXXXXXX           # Google Tag Manager (optional)
```

All public env vars must use `PUBLIC_` prefix to be accessible in client-side Astro components.

---

## Writing Content

### English Posts (`src/content/blog/en/*.mdx`)

- Headline: H1 must include primary keyword, under 65 chars
- Meta description in frontmatter: natural, includes keyword, 120–155 chars
- Intro: Answer the search intent in the first 100 words
- Use H2 and H3 headings that reflect common search queries
- Internal links: link to at least one service page per post

### Arabic Posts (`src/content/blog/ar/*.mdx`)

- Posts are **translations**, not just machine-translated — tone must be native
- RTL punctuation: use Arabic comma `،` not `,`; Arabic question mark `؟` not `?`
- Keyword research must be done in Arabic — do not translate English keywords literally
- Meta description must be rewritten for Arabic searchers, not translated word-for-word

---

## Deployment Checklist

Before every production deploy:

- [ ] `astro build` completes with zero errors
- [ ] All pages have unique `<title>` and `<meta name="description">`
- [ ] `sitemap-index.xml` generated and includes both `/en/` and `/ar/` URLs
- [ ] `robots.txt` points to sitemap URL
- [ ] Lighthouse score ≥ 90 on Performance, SEO, Accessibility for both locales
- [ ] hreflang tags verified (use hreflang checker tool)
- [ ] No broken internal links (`astro check` + link checker CI step)
- [ ] OG images render correctly (verify with opengraph.xyz)
- [ ] Contact form tested in both languages
- [ ] Draft posts excluded from sitemap and listing pages

---

## Naming Conventions

| Thing                | Convention                      | Example                          |
| -------------------- | ------------------------------- | -------------------------------- |
| Astro components     | PascalCase                      | `ServiceCard.astro`              |
| React islands        | PascalCase + `.tsx`             | `ContactForm.tsx`                |
| Content files        | `kebab-case.mdx`                | `seo-audit-guide.mdx`            |
| i18n keys            | `dot.notation`                  | `nav.services`                   |
| CSS classes (custom) | `kebab-case`                    | `.blog-post-header`              |
| Utility functions    | `camelCase`                     | `getSortedPosts()`               |
| Route slugs          | `kebab-case`, language-agnostic | `seo-audit` (same for EN and AR) |

---

## Do Not Do These Things

- **Do not** use `<a href="/en/...">` hardcoded in components — always use `Astro.url` or i18n helpers to build locale-aware links
- **Do not** put Arabic content in English content files or vice versa
- **Do not** use `position: absolute` or `left:`/`right:` CSS properties without also handling the RTL mirror
- **Do not** create a page without a `SEOHead` slot filled
- **Do not** commit `.env` — only `.env.example` with dummy values
- **Do not** add client-side JS to components that don't need interactivity — Astro is static-first
- **Do not** use `getStaticPaths` without filtering by `lang` — always scope to the current locale
- **Do not** generate a sitemap entry for draft posts or 404 pages

---

## Quick Reference: Adding a New Service

1. Create `src/content/services/en/your-service.mdx` with English frontmatter + body
2. Create `src/content/services/ar/your-service.mdx` with Arabic frontmatter + body (same `slug` value)
3. Both files will be picked up by `[slug].astro` in `/en/services/` and `/ar/services/`
4. Add FAQ questions to frontmatter for automatic schema injection
5. Add to `en.ts` and `ar.ts` any new UI strings the service page needs

## Quick Reference: Adding a New Blog Post

1. Create `src/content/blog/en/your-post-slug.mdx` — set `draft: true` while writing
2. Create `src/content/blog/ar/your-post-slug.mdx` — same `slug`, translated content
3. Set `draft: false` and set a `pubDate` when ready to publish
4. Post will appear in listing, sitemap, and RSS automatically

---

_Last updated: June 2026_
