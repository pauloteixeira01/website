import { FaDatabase } from "react-icons/fa6";

import GlitchText from "@/components/cyberpunk/GlitchText";

export default function ArchiveHeader() {
  return (
    <div className='cyber-panel'>
      <div className='flex flex-wrap items-center justify-between gap-4 border-b border-primary/20 bg-primary/5 px-5 py-3'>
        <div className='flex items-center gap-3 text-primary'>
          <FaDatabase aria-hidden='true' />

          <span className='text-sm tracking-widest'>KNOWLEDGE_DATABASE</span>
        </div>

        <div className='flex items-center gap-2 text-xs tracking-widest text-primary'>
          <span className='size-2 rounded-full bg-primary shadow-neon-green' />
          DATABASE_ONLINE
        </div>
      </div>

      <div className='relative overflow-hidden p-5 sm:p-7'>
        <div
          aria-hidden='true'
          className='pointer-events-none absolute right-8 top-6 hidden text-[100px] leading-none text-primary/5 lg:block'
        >
          <FaDatabase />
        </div>

        <p className='mb-3 text-xs tracking-[0.3em] text-secondary'>
          {"// KNOWLEDGE_IS_POWER"}
        </p>

        <h1 className='neon-text font-orbitron text-2xl font-bold tracking-wider sm:text-3xl lg:text-4xl'>
          <GlitchText text='UNDERGROUND ARCHIVES' />

          <span className='terminal-cursor' aria-hidden='true'>
            _
          </span>
        </h1>

        <p className='mt-4 max-w-3xl leading-relaxed text-muted'>
          A collection of knowledge, ideas, experiments and reflections stored
          within this independent digital territory.
        </p>

        <div className='mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-primary/10 pt-3 text-xs tracking-wider'>
          <span className='text-primary'>
            &gt; Knowledge repository loaded.
          </span>

          <span className='text-secondary/80'>
            Information wants to be free.
          </span>
        </div>
      </div>
    </div>
  );
}
