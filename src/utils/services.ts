import { getCollection } from "astro:content";
import type { Lang } from "../i18n";

export async function getServices(lang: Lang) {
  const services = await getCollection(
    "services",
    (entry) => entry.data.lang === lang
  );
  return services.sort((a, b) => a.data.order - b.data.order);
}

export async function getServiceBySlug(lang: Lang, sharedSlug: string) {
  const services = await getCollection(
    "services",
    (entry) => entry.data.lang === lang && entry.data.sharedSlug === sharedSlug
  );
  return services[0] ?? null;
}

export async function getFeaturedServices(lang: Lang) {
  const services = await getServices(lang);
  return services.filter((s) => s.data.featured);
}
