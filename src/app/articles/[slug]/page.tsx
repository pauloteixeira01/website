import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaArrowLeft } from "react-icons/fa6";

import { inter } from "@/shared/fonts";

import {
  articles,
  getArticleBySlug,
  getAdjacentArticles,
  getRelatedArticles,
} from "@/data/articles";

import ReaderHeader from "@/components/archives/reader/ReaderHeader";
import ReadingProgress from "@/components/archives/reader/ReadingProgress";
import TableOfContents from "@/components/archives/reader/TableOfContents";
import ReaderNavigation from "@/components/archives/reader/ReaderNavigation";
import RelatedRecords from "@/components/archives/reader/RelatedRecords";
import ImmersiveMode from "@/components/archives/reader/ImmersiveMode";

import FormatUsbDriveArticle from "../_content/FormatUsbDriveArticle";
import WhatIsAComputer from "../_content/WhatIsAComputer";
import ProgrammingLogic from "../_content/ProgrammingLogic";

type ArticlePageProps = {
  params: Promise<{
    slug: string;
  }>;
};

const contentBySlug: Partial<Record<string, React.ComponentType>> = {
  "format-usb-drive-using-terminal-debian-ubuntu": FormatUsbDriveArticle,

  "what-is-a-computer": WhatIsAComputer,

  "programming-logic": ProgrammingLogic,
};

export function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;

  const article = getArticleBySlug(slug);

  if (!article) {
    return {
      title: "Record Not Found | My World",
    };
  }

  return {
    title: `${article.title} | My World`,
    description: article.excerpt,
    keywords: [...article.tags],
    authors: [{ name: "Paulo Teixeira" }],
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      publishedTime: article.date,
      tags: [...article.tags],
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;

  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const ArticleContent = contentBySlug[slug];

  const { previous, next } = getAdjacentArticles(slug);

  const relatedArticles = getRelatedArticles(slug);

  return (
    <section
      id='reader-top'
      className='mx-auto w-full max-w-400 scroll-mt-28 px-5 py-6 lg:px-10 lg:py-8'
    >
      {/* Reader controls */}

      <div className='mb-6 flex flex-wrap items-center justify-between gap-4'>
        <Link
          href='/articles'
          className='inline-flex items-center gap-3 text-sm tracking-widest text-primary transition-colors hover:text-secondary'
        >
          <FaArrowLeft aria-hidden='true' />
          RETURN_TO_ARCHIVES
        </Link>

        <ImmersiveMode />
      </div>

      {/* Record header */}

      <ReaderHeader article={article} />

      {/* Reading progress */}

      <div className='sticky top-28 z-30 mt-5'>
        <ReadingProgress key={article.id} targetId='article-content' />
      </div>

      {/* Neural reader layout */}

      <div className='mx-auto mt-6 grid w-full max-w-7xl items-start gap-6 lg:grid-cols-[280px_minmax(0,1fr)] xl:grid-cols-[300px_minmax(0,1fr)]'>
        {/* Record index */}

        <aside className='min-w-0 lg:sticky lg:top-48'>
          <TableOfContents
            key={article.id}
            targetId='article-content'
            articleId={article.id}
          />
        </aside>

        {/* Reading area */}

        <article
          aria-label={article.title}
          className='cyber-panel w-full min-w-0'
        >
          <div className='border-b border-primary/20 bg-primary/5 px-5 py-3 text-xs tracking-widest text-primary'>
            {"// RECORD_CONTENT"}
          </div>

          <div
            id='article-content'
            className={`${inter.className} min-w-0 p-4 leading-relaxed text-foreground sm:p-8`}
          >
            {ArticleContent ? (
              <ArticleContent />
            ) : (
              <p className='text-muted'>
                The full content for this record is coming soon.
              </p>
            )}
          </div>

          {/* Record footer */}

          <div className='flex flex-wrap items-center justify-between gap-4 border-t border-primary/20 bg-primary/5 px-5 py-4 text-xs tracking-widest text-muted'>
            <span>RECORD: {article.id}</span>

            <span className='text-primary'>END_OF_RECORD_</span>
          </div>
        </article>
      </div>

      {/* Reader navigation and related records */}

      <div className='mx-auto mt-8 w-full max-w-7xl'>
        <ReaderNavigation previous={previous} next={next} />

        <RelatedRecords articles={relatedArticles} />
      </div>
    </section>
  );
}
