import { en } from "./en";
import { ar } from "./ar";

export type Lang = "en" | "ar";

const translations: Record<Lang, typeof en> = { en, ar };

export function getLangFromUrl(url: URL): Lang {
  const [, lang] = url.pathname.split("/");
  if (lang === "ar") return "ar";
  return "en";
}

export function useTranslations(lang: Lang) {
  return function t(key: keyof typeof en): string {
    return (translations[lang] as Record<string, string>)[key] ?? key;
  };
}

export function getLocalePath(lang: Lang, path: string): string {
  const clean = path.replace(/^\/(en|ar)/, "");
  return `/${lang}${clean}`;
}

export function getAlternateLang(lang: Lang): Lang {
  return lang === "en" ? "ar" : "en";
}
