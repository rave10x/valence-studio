"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import {
  JOURNAL_ARTICLES,
  JOURNAL_CATEGORIES,
  type JournalCategory,
} from "@/data/journal";

const PER_PAGE = 4;

export function JournalIndexClient() {
  const [category, setCategory] = useState<JournalCategory>("All");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const featured = JOURNAL_ARTICLES.find((a) => a.featured) ?? JOURNAL_ARTICLES[0];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return JOURNAL_ARTICLES.filter((a) => {
      const catMatch = category === "All" || a.category === category;
      const textMatch =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [category, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);

  const handleCategoryChange = (cat: JournalCategory) => {
    setCategory(cat);
    setPage(1);
  };

  return (
    <div className="space-y-16">
      {/* Featured Article */}
      {featured && (
        <article className="overflow-hidden rounded-3xl border border-white/12 bg-[#141614]">
          <Link
            href={`/journal/${featured.slug}`}
            className="group grid items-center gap-8 p-6 sm:p-8 lg:grid-cols-[1.1fr_0.9fr]"
          >
            <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-white/10">
              <Image
                src={featured.coverImage}
                alt={featured.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 52vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-[#C5F36B] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#101110]">
                  Featured Essay
                </span>
                <span className="font-mono text-xs text-[#999D97]">
                  {featured.category} · {featured.readingTime}
                </span>
              </div>
              <h2 className="mt-4 font-display text-2xl font-bold leading-tight text-[#F5F5EF] transition-colors group-hover:text-[#C5F36B] sm:text-4xl">
                {featured.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#999D97] sm:text-base">
                {featured.excerpt}
              </p>
              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5 text-xs text-[#999D97]">
                <span>
                  {featured.author.name} · {featured.publishedAt}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[#C5F36B]">
                  Read article <ArrowUpRight className="size-4" />
                </span>
              </div>
            </div>
          </Link>
        </article>
      )}

      {/* Filter + Search Bar */}
      <div className="flex flex-col justify-between gap-4 border-y border-white/10 py-6 lg:flex-row lg:items-center">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter articles">
          {JOURNAL_CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleCategoryChange(cat)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition-colors sm:text-sm ${
                  active
                    ? "bg-[#C5F36B] font-semibold text-[#101110]"
                    : "border border-white/12 bg-[#151715] text-[#999D97] hover:text-[#F5F5EF]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#999D97]" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Search insights..."
            aria-label="Search journal articles"
            className="h-10 w-full rounded-full border border-white/15 bg-[#151715] pr-4 pl-10 text-sm text-[#F5F5EF] placeholder:text-[#999D97] focus:border-[#C5F36B] focus:outline-none"
          />
        </div>
      </div>

      {/* Article Grid */}
      {paginated.length === 0 ? (
        <div className="rounded-3xl border border-white/10 bg-[#151715] p-10 text-center">
          <p className="font-display text-xl font-bold text-[#F5F5EF]">
            No matching articles found
          </p>
          <p className="mt-2 text-sm text-[#999D97]">
            Try clearing your search filter or switching back to All categories.
          </p>
        </div>
      ) : (
        <div className="grid gap-8 md:grid-cols-2">
          {paginated.map((article) => (
            <article
              key={article.slug}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-[#151715] transition-colors hover:border-[#C5F36B]/45"
            >
              <Link href={`/journal/${article.slug}`} className="flex h-full flex-col">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image
                    src={article.coverImage}
                    alt={article.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 48vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[#999D97]">
                      <span className="text-[#C5F36B] uppercase">{article.category}</span>
                      <span>{article.readingTime}</span>
                    </div>
                    <h3 className="mt-3 font-display text-2xl font-bold leading-snug text-[#F5F5EF] transition-colors group-hover:text-[#C5F36B]">
                      {article.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#999D97]">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-[#999D97]">
                    <span>{article.publishedAt}</span>
                    <span className="inline-flex items-center gap-1 font-mono text-[#F5F5EF] group-hover:text-[#C5F36B]">
                      Read <ArrowUpRight className="size-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => setPage(num)}
              className={`grid size-10 cursor-pointer place-items-center rounded-full font-mono text-xs transition-colors ${
                safePage === num
                  ? "bg-[#C5F36B] font-bold text-[#101110]"
                  : "border border-white/15 bg-[#151715] text-[#999D97] hover:text-[#F5F5EF]"
              }`}
            >
              {num}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
