import Image from "next/image";
import {
  FaCalendarDays,
  FaClock,
  FaFileCode,
  FaShieldHalved,
} from "react-icons/fa6";

import type { Article } from "@/types/article";

type ReaderHeaderProps = {
  article: Article;
};

export default function ReaderHeader({ article }: ReaderHeaderProps) {
  return (
    <header className='cyber-panel'>
      {/* Record identification */}

      <div className='flex flex-wrap items-center justify-between gap-4 border-b border-primary/20 bg-primary/5 px-5 py-3'>
        <div className='flex items-center gap-3 text-sm tracking-widest text-primary'>
          <FaFileCode aria-hidden='true' />

          <span>NEURAL_READER</span>

          <span className='text-muted'>{`//`}</span>

          <span>{article.id}</span>
        </div>

        <div className='flex items-center gap-2 text-xs tracking-widest text-primary'>
          <FaShieldHalved aria-hidden='true' />
          ACCESS_GRANTED
        </div>
      </div>

      {/* Article image */}

      <div className='cyber-scanlines relative h-40 overflow-hidden border-b border-primary/20 bg-black sm:h-56'>
        <Image
          src={article.image}
          alt=''
          fill
          sizes='(max-width: 768px) 100vw, 1200px'
          className='object-contain p-6 opacity-80'
        />

        <div
          aria-hidden='true'
          className='pointer-events-none absolute inset-0 bg-linear-to-t from-black/80 to-transparent'
        />

        <span className='absolute bottom-4 left-5 border border-primary/40 bg-black/90 px-3 py-2 text-xs tracking-widest text-primary'>
          {article.category.toUpperCase()}
        </span>

        <span className='absolute right-5 top-4 text-xs tracking-widest text-primary'>
          [ PUBLIC_RECORD ]
        </span>
      </div>

      {/* Article information */}

      <div className='p-5 sm:p-8'>
        <p className='mb-4 text-xs tracking-[0.3em] text-secondary'>
          {"// RECORD_DECRYPTED"}
        </p>

        <h1 className='font-orbitron text-2xl font-bold leading-relaxed text-primary sm:text-3xl lg:text-4xl'>
          {article.title}
        </h1>

        <p className='mt-5 max-w-4xl text-base leading-relaxed text-muted sm:text-lg'>
          {article.excerpt}
        </p>

        <div className='mt-6 flex flex-wrap items-center gap-6 border-t border-primary/15 pt-5 text-xs tracking-wider text-muted'>
          <div className='flex items-center gap-2'>
            <FaCalendarDays aria-hidden='true' className='text-primary' />
            PUBLISHED:
            <time dateTime={article.date} className='text-foreground'>
              {article.date}
            </time>
          </div>

          <div className='flex items-center gap-2'>
            <FaClock aria-hidden='true' className='text-primary' />
            READ_TIME:
            <span className='text-foreground'>
              {article.readingTime.toUpperCase()}
            </span>
          </div>
        </div>

        {/* Article tags */}

        <div className='mt-5 flex flex-wrap gap-2'>
          {article.tags.map((tag) => (
            <span
              key={tag}
              className='border border-primary/20 bg-primary/5 px-3 py-1 text-xs text-primary/80'
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>
    </header>
  );
}
