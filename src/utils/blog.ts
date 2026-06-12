import { getCollection } from "astro:content";
import type { Lang } from "../i18n";

const POSTS_PER_PAGE = 9;

export async function getSortedPosts(lang: Lang) {
  const posts = await getCollection(
    "blog",
    (entry) => entry.data.lang === lang && !entry.data.draft
  );
  return posts.sort(
    (a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime()
  );
}

export async function getPaginatedPosts(lang: Lang, page: number) {
  const all = await getSortedPosts(lang);
  const total = Math.ceil(all.length / POSTS_PER_PAGE);
  const start = (page - 1) * POSTS_PER_PAGE;
  const posts = all.slice(start, start + POSTS_PER_PAGE);
  return { posts, total, current: page, perPage: POSTS_PER_PAGE };
}

export async function getPostsByTag(lang: Lang, tag: string) {
  const all = await getSortedPosts(lang);
  return all.filter((post) => post.data.tags.includes(tag));
}

export async function getPostBySharedSlug(lang: Lang, sharedSlug: string) {
  const posts = await getCollection(
    "blog",
    (entry) => entry.data.lang === lang && entry.data.sharedSlug === sharedSlug && !entry.data.draft
  );
  return posts[0] ?? null;
}

export async function getAllTags(lang: Lang): Promise<string[]> {
  const posts = await getSortedPosts(lang);
  const tagSet = new Set<string>();
  posts.forEach((post) => post.data.tags.forEach((t) => tagSet.add(t)));
  return Array.from(tagSet).sort();
}
