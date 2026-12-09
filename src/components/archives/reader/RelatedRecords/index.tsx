import { FaNetworkWired } from "react-icons/fa6";

import type { Article } from "@/types/article";
import ArchiveCard from "@/components/archives/ArchiveCard";

type RelatedRecordsProps = {
  articles: readonly Article[];
};

export default function RelatedRecords({ articles }: RelatedRecordsProps) {
  if (articles.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby='related-records-title' className='mt-8'>
      <div className='cyber-panel'>
        {/* Related records header */}

        <div className='flex flex-wrap items-center justify-between gap-4 border-b border-primary/20 bg-primary/5 px-5 py-4'>
          <div className='flex items-center gap-3 text-primary'>
            <FaNetworkWired aria-hidden='true' />

            <h2 id='related-records-title' className='text-sm tracking-widest'>
              RELATED_RECORDS
            </h2>
          </div>

          <span className='text-xs tracking-widest text-secondary'>
            CONNECTIONS_FOUND: {String(articles.length).padStart(3, "0")}
          </span>
        </div>

        <div className='p-5 sm:p-6'>
          <p className='mb-6 text-sm leading-relaxed text-muted'>
            Additional knowledge records connected to this transmission.
          </p>

          <div className='grid gap-6 md:grid-cols-2 xl:grid-cols-3'>
            {articles.map((article) => (
              <ArchiveCard key={article.id} article={article} />
            ))}
          </div>
        </div>

        <div className='flex flex-wrap items-center justify-between gap-4 border-t border-primary/20 px-5 py-3 text-xs tracking-widest text-muted'>
          <span>NETWORK_SCAN: COMPLETE</span>

          <span className='text-primary'>CONNECTIONS_ESTABLISHED_</span>
        </div>
      </div>
    </section>
  );
}
