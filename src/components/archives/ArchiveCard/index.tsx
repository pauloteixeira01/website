import Image from "next/image";
import Link from "next/link";
import { FaArrowRight, FaClock, FaFileCode } from "react-icons/fa6";

import type { Article } from "@/types/article";

type ArchiveCardProps = {
  article: Article;
};

export default function ArchiveCard({ article }: ArchiveCardProps) {
  return (
    <Link href={`/articles/${article.slug}`} className='group block h-full'>
      <article className='cyber-panel flex h-full flex-col transition-colors duration-300 hover:border-primary/60 hover:shadow-neon-green'>
        {/* Record identification */}

        <div className='flex items-center justify-between gap-3 border-b border-primary/20 bg-primary/5 px-4 py-3 text-xs tracking-widest'>
          <div className='flex items-center gap-2 text-primary'>
            <FaFileCode aria-hidden='true' />

            {article.id}
          </div>

          <span className='text-muted'>[ PUBLIC ]</span>
        </div>

        {/* Record image */}

        <div className='cyber-scanlines relative h-48 overflow-hidden border-b border-primary/20 bg-black'>
          <Image
            src={article.image}
            alt=''
            fill
            sizes='(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw'
            className='object-contain p-4 opacity-70 grayscale transition-all duration-500 group-hover:scale-105 group-hover:opacity-100 group-hover:grayscale-0 motion-reduce:transform-none motion-reduce:transition-none'
          />

          <div className='pointer-events-none absolute inset-0 bg-linear-to-t from-black/70 to-transparent' />

          <span className='absolute bottom-3 left-3 border border-primary/30 bg-black/90 px-3 py-1 text-xs tracking-wider text-primary'>
            {article.category.toUpperCase()}
          </span>

          <span
            aria-hidden='true'
            className='absolute right-3 top-3 size-5 border-r border-t border-primary'
          />
        </div>

        {/* Record content */}

        <div className='flex flex-1 flex-col p-5'>
          <div className='mb-4 flex flex-wrap items-center justify-between gap-3 text-xs text-muted'>
            <time dateTime={article.date}>{article.date}</time>

            <span className='flex items-center gap-2'>
              <FaClock aria-hidden='true' />

              {article.readingTime.toUpperCase()}
            </span>
          </div>

          <h2 className='font-orbitron text-base font-semibold leading-relaxed text-foreground transition-colors group-hover:text-primary'>
            {article.title}
          </h2>

          <p className='mt-4 text-sm leading-relaxed text-muted'>
            {article.excerpt}
          </p>

          {/* Tags */}

          <div className='mt-auto flex flex-wrap gap-2 pt-6'>
            {article.tags.map((tag) => (
              <span
                key={tag}
                className='border border-primary/15 bg-primary/5 px-2 py-1 text-xs text-primary/80'
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Access record */}

        <div className='flex items-center justify-between gap-3 border-t border-primary/20 bg-primary/5 px-5 py-4 text-xs tracking-widest text-primary transition-colors group-hover:bg-primary/10'>
          <span>ACCESS_RECORD</span>

          <FaArrowRight
            aria-hidden='true'
            className='transition-transform group-hover:translate-x-1 motion-reduce:transform-none'
          />
        </div>
      </article>
    </Link>
  );
}
