import { FaBook, FaTerminal, FaClock } from "react-icons/fa6";

import type { ExperimentLog } from "@/types/experiment";

type ResearchLogsProps = {
  logs: readonly ExperimentLog[];
};

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "short",
  day: "2-digit",
  timeZone: "UTC",
});

export default function ResearchLogs({ logs }: ResearchLogsProps) {
  const sortedLogs = [...logs].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <section aria-labelledby='research-logs-title' className='cyber-panel'>
      <div className='flex flex-wrap items-center justify-between gap-4 border-b border-secondary/20 bg-secondary/5 px-5 py-4'>
        <div className='flex items-center gap-3 text-secondary'>
          <FaBook aria-hidden='true' />

          <h2 id='research-logs-title' className='text-sm tracking-widest'>
            RESEARCH_LOGS
          </h2>
        </div>

        <span className='text-xs tracking-widest text-muted'>
          ENTRIES: {String(logs.length).padStart(3, "0")}
        </span>
      </div>

      <div className='space-y-5 p-5 sm:p-6'>
        {sortedLogs.length > 0 ? (
          sortedLogs.map((log) => (
            <article
              key={log.id}
              className='border border-border bg-background/70'
            >
              <div className='flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3 text-xs tracking-wider'>
                <span className='flex items-center gap-2 text-secondary'>
                  <FaTerminal aria-hidden='true' />

                  {log.id}
                </span>

                <time
                  dateTime={log.date}
                  className='flex items-center gap-2 text-muted'
                >
                  <FaClock aria-hidden='true' />

                  {dateFormatter.format(new Date(log.date))}
                </time>
              </div>

              <div className='p-5'>
                <h3 className='font-orbitron text-sm text-foreground'>
                  {log.title}
                </h3>

                <p className='mt-4 text-sm leading-relaxed text-muted'>
                  {log.description}
                </p>
              </div>
            </article>
          ))
        ) : (
          <div className='border border-dashed border-border p-8 text-center'>
            <FaTerminal
              aria-hidden='true'
              className='mx-auto mb-4 text-3xl text-secondary/50'
            />

            <p className='text-sm tracking-widest text-secondary'>
              AWAITING_RESEARCH_ENTRIES
            </p>

            <p className='mt-3 text-sm text-muted'>
              No research logs have been published for this experiment yet.
            </p>
          </div>
        )}
      </div>

      <div className='border-t border-secondary/20 px-5 py-3 text-xs tracking-widest text-muted'>
        RESEARCH_ARCHIVE_READY_
      </div>
    </section>
  );
}
