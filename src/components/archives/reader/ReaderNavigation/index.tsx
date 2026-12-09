import Link from "next/link";
import {
  FaArrowLeft,
  FaArrowRight,
  FaArrowUp,
  FaCodeBranch,
} from "react-icons/fa6";

import type { Article } from "@/types/article";

type ReaderNavigationProps = {
  previous?: Article;
  next?: Article;
};

export default function ReaderNavigation({
  previous,
  next,
}: ReaderNavigationProps) {
  return (
    <nav aria-label='Article navigation' className='cyber-panel'>
      {/* Navigation header */}

      <div className='flex items-center gap-3 border-b border-primary/20 bg-primary/5 px-5 py-4 text-xs tracking-widest text-primary'>
        <FaCodeBranch aria-hidden='true' />
        RECORD_NAVIGATION
      </div>

      {/* Adjacent records */}

      <div className='grid divide-y divide-primary/15 sm:grid-cols-2 sm:divide-x sm:divide-y-0'>
        {/* Previous record */}

        {previous ? (
          <Link
            href={`/articles/${previous.slug}`}
            className='group flex flex-col gap-3 p-6 transition-colors hover:bg-primary/5'
          >
            <span className='flex items-center gap-3 text-xs tracking-widest text-primary'>
              <FaArrowLeft aria-hidden='true' />
              PREVIOUS_RECORD
            </span>

            <span className='text-xs text-secondary'>{previous.id}</span>

            <span className='font-orbitron text-sm leading-relaxed text-foreground group-hover:text-primary'>
              {previous.title}
            </span>
          </Link>
        ) : (
          <div className='flex flex-col gap-3 p-6'>
            <span className='text-xs tracking-widest text-muted'>
              PREVIOUS_RECORD
            </span>

            <span className='text-sm text-muted'>NO_RECORD_AVAILABLE</span>
          </div>
        )}

        {/* Next record */}

        {next ? (
          <Link
            href={`/articles/${next.slug}`}
            className='group flex flex-col gap-3 p-6 transition-colors hover:bg-primary/5 sm:items-end sm:text-right'
          >
            <span className='flex items-center gap-3 text-xs tracking-widest text-primary'>
              NEXT_RECORD
              <FaArrowRight aria-hidden='true' />
            </span>

            <span className='text-xs text-secondary'>{next.id}</span>

            <span className='font-orbitron text-sm leading-relaxed text-foreground group-hover:text-primary'>
              {next.title}
            </span>
          </Link>
        ) : (
          <div className='flex flex-col gap-3 p-6 sm:items-end'>
            <span className='text-xs tracking-widest text-muted'>
              NEXT_RECORD
            </span>

            <span className='text-sm text-muted'>NO_RECORD_AVAILABLE</span>
          </div>
        )}
      </div>

      {/* Navigation footer */}

      <div className='flex flex-wrap items-center justify-between gap-5 border-t border-primary/20 bg-primary/5 px-5 py-4'>
        <Link
          href='/articles'
          className='flex items-center gap-3 text-xs tracking-widest text-primary transition-colors hover:text-secondary'
        >
          <FaArrowLeft aria-hidden='true' />
          RETURN_TO_ARCHIVES
        </Link>

        <a
          href='#reader-top'
          className='flex items-center gap-3 text-xs tracking-widest text-primary transition-colors hover:text-secondary'
        >
          <FaArrowUp aria-hidden='true' />
          BACK_TO_TOP
        </a>
      </div>
    </nav>
  );
}
