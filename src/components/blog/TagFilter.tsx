import { useState } from "react";

interface TagFilterProps {
  tags: string[];
  lang: "en" | "ar";
  activeTag?: string;
}

export default function TagFilter({ tags, lang, activeTag }: TagFilterProps) {
  const [selected, setSelected] = useState<string | null>(activeTag ?? null);
  const allLabel = lang === "ar" ? "الكل" : "All";

  function navigate(tag: string | null) {
    setSelected(tag);
    const base = `/${lang}/blog/`;
    window.location.href = tag ? `${base}tag/${tag}/` : base;
  }

  return (
    <div
      className="flex flex-wrap gap-2"
      role="group"
      aria-label={lang === "ar" ? "تصفية حسب الوسم" : "Filter by tag"}
    >
      <button
        onClick={() => navigate(null)}
        className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
          !selected
            ? "bg-brand-600 text-white border-brand-600"
            : "border-gray-200 text-gray-600 hover:bg-gray-50"
        }`}
        aria-pressed={!selected}
      >
        {allLabel}
      </button>
      {tags.map((tag) => (
        <button
          key={tag}
          onClick={() => navigate(tag)}
          className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
            selected === tag
              ? "bg-brand-600 text-white border-brand-600"
              : "border-gray-200 text-gray-600 hover:bg-gray-50"
          }`}
          aria-pressed={selected === tag}
        >
          {tag}
        </button>
      ))}
    </div>
  );
}
