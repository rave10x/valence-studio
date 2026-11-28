import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { getJournalArticleBySlug, JOURNAL_ARTICLES } from "@/data/journal";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ShareArticleButton } from "@/components/sections/share-article-button";
import { CTASection } from "@/components/sections/cta-section";

export function generateStaticParams() {
  return JOURNAL_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getJournalArticleBySlug(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function JournalArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getJournalArticleBySlug(slug);
  if (!article) notFound();

  const related = JOURNAL_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 2);

  return (
    <div className="bg-[#101110] pt-28">
      <article className="mx-auto max-w-[1400px] px-4 pb-20 sm:px-6 lg:px-10">
        <Breadcrumbs
          items={[
            { label: "Journal", href: "/journal" },
            { label: article.category },
          ]}
        />

        <header className="max-w-4xl">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#999D97]">
            <span className="text-[#C5F36B] uppercase">{article.category}</span>
            <span>·</span>
            <span>{article.publishedAt}</span>
            <span>·</span>
            <span>{article.readingTime}</span>
          </div>

          <h1 className="mt-4 font-display text-[clamp(2.2rem,4.6vw,4.2rem)] font-bold leading-[1.03] tracking-[-0.03em] text-[#F5F5EF]">
            {article.title}
          </h1>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-white/10 py-4">
            <div>
              <p className="text-sm font-semibold text-[#F5F5EF]">
                {article.author.name}
              </p>
              <p className="font-mono text-[11px] text-[#999D97]">
                {article.author.role}
              </p>
            </div>
            <ShareArticleButton title={article.title} />
          </div>
        </header>

        <div className="relative mt-10 aspect-[16/9] max-h-[560px] w-full overflow-hidden rounded-3xl border border-white/12 bg-[#171917]">
          <Image
            src={article.coverImage}
            alt={article.alt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 1320px"
            className="object-cover"
          />
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-[0.34fr_0.66fr] lg:items-start">
          {/* Table of Contents */}
          <aside className="rounded-3xl border border-white/10 bg-[#151715] p-6 lg:sticky lg:top-28">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#C5F36B]">
              Table of Contents
            </p>
            <ul className="mt-4 space-y-3 text-sm">
              {article.sections.map((sec) => (
                <li key={sec.id}>
                  <a
                    href={`#${sec.id}`}
                    className="block text-[#999D97] transition-colors hover:text-[#F5F5EF]"
                  >
                    {sec.heading}
                  </a>
                </li>
              ))}
            </ul>
          </aside>

          {/* Rich Content */}
          <div className="space-y-12">
            {article.sections.map((sec) => (
              <section key={sec.id} id={sec.id} className="scroll-mt-28">
                <h2 className="font-display text-2xl font-bold text-[#F5F5EF] sm:text-3xl">
                  {sec.heading}
                </h2>
                <div className="mt-4 space-y-4 text-base leading-relaxed text-[#999D97] sm:text-lg">
                  {sec.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
                {sec.codeSnippet && (
                  <pre className="mt-6 overflow-x-auto rounded-2xl border border-white/12 bg-[#141614] p-5 font-mono text-xs leading-relaxed text-[#C5F36B]">
                    <code>{sec.codeSnippet}</code>
                  </pre>
                )}
              </section>
            ))}
          </div>
        </div>

        {/* Related Articles */}
        <section className="mt-20 border-t border-white/10 pt-14">
          <div className="mb-8 flex items-end justify-between">
            <h2 className="font-display text-3xl font-bold text-[#F5F5EF]">
              MORE <span className="text-[#C5F36B]">INSIGHTS.</span>
            </h2>
            <Link href="/journal" className="font-mono text-xs text-[#C5F36B]">
              All articles →
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                href={`/journal/${rel.slug}`}
                className="group flex flex-col justify-between rounded-3xl border border-white/10 bg-[#151715] p-6 transition-colors hover:border-[#C5F36B]/45"
              >
                <div>
                  <span className="font-mono text-[11px] uppercase text-[#C5F36B]">
                    {rel.category} · {rel.readingTime}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#F5F5EF] group-hover:text-[#C5F36B]">
                    {rel.title}
                  </h3>
                </div>
                <span className="mt-5 inline-flex items-center gap-1 font-mono text-xs text-[#999D97]">
                  Read next <ArrowUpRight className="size-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </article>

      <CTASection />
    </div>
  );
}
