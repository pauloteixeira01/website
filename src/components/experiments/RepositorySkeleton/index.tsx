import { FaGithub } from "react-icons/fa6";

export default function RepositorySkeleton() {
  return (
    <section
      aria-label='Loading GitHub repositories'
      aria-busy='true'
      className='cyber-panel mt-8'
    >
      <div className='flex flex-wrap items-center justify-between gap-4 border-b border-primary/20 bg-primary/5 px-5 py-4'>
        <span className='flex items-center gap-3 text-sm tracking-widest text-primary'>
          <FaGithub aria-hidden='true' />
          SOURCE_CODE_NETWORK
        </span>

        <span
          role='status'
          className='text-xs tracking-widest text-warning motion-safe:animate-pulse'
        >
          CONNECTING...
        </span>
      </div>

      <div className='space-y-6 p-5 sm:p-6'>
        <p className='text-sm tracking-wider text-muted'>
          &gt; Establishing external network connection...
        </p>

        <div
          aria-hidden='true'
          className='grid gap-5 md:grid-cols-2 xl:grid-cols-3'
        >
          {Array.from({ length: 3 }, (_, index) => (
            <div
              key={index}
              className='space-y-5 border border-border bg-background p-5 motion-safe:animate-pulse'
            >
              <div className='h-3 w-24 bg-primary/10' />

              <div className='h-5 w-3/4 bg-primary/10' />

              <div className='space-y-2'>
                <div className='h-3 w-full bg-surface' />
                <div className='h-3 w-2/3 bg-surface' />
              </div>

              <div className='h-8 w-full bg-primary/5' />
            </div>
          ))}
        </div>
      </div>

      <div className='border-t border-border px-5 py-3 text-xs tracking-widest text-muted'>
        AWAITING_REMOTE_TRANSMISSION_
      </div>
    </section>
  );
}
