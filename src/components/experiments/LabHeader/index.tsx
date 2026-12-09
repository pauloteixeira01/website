import { FaFlask, FaMicrochip, FaAtom } from "react-icons/fa6";

import GlitchText from "@/components/cyberpunk/GlitchText";

export default function LabHeader() {
  return (
    <div className='cyber-panel'>
      {/* Laboratory identification */}

      <div className='flex flex-wrap items-center justify-between gap-4 border-b border-secondary/20 bg-secondary/5 px-5 py-3'>
        <div className='flex items-center gap-3 text-secondary'>
          <FaFlask aria-hidden='true' />

          <span className='text-sm tracking-widest'>UNDERGROUND_LAB</span>
        </div>

        <div className='flex items-center gap-2 text-xs tracking-widest text-primary'>
          <span className='size-2 rounded-full bg-primary shadow-neon-green' />
          LAB_ONLINE
        </div>
      </div>

      {/* Laboratory presentation */}

      <div className='relative overflow-hidden p-5 sm:p-7'>
        <div
          aria-hidden='true'
          className='pointer-events-none absolute right-10 top-6 hidden text-[120px] text-secondary/5 lg:block'
        >
          <FaAtom />
        </div>

        <p className='mb-3 text-xs tracking-[0.3em] text-secondary'>
          {"// BEYOND_THE_LIMITS"}
        </p>

        <h1 className='neon-text-cyan font-orbitron text-2xl font-bold tracking-wider sm:text-3xl lg:text-4xl'>
          <GlitchText text='EXPERIMENTAL DIVISION' />

          <span className='terminal-cursor' aria-hidden='true'>
            _
          </span>
        </h1>

        <p className='mt-4 max-w-3xl leading-relaxed text-muted'>
          An independent laboratory dedicated to exploring technology,
          artificial intelligence, robotics and the boundaries of human
          innovation.
        </p>

        <div className='mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-secondary/15 pt-4 text-xs tracking-wider'>
          <span className='flex items-center gap-2 text-secondary'>
            <FaMicrochip aria-hidden='true' />
            RESEARCH_PROTOCOL: ACTIVE
          </span>

          <span className='text-primary/80'>
            Curiosity is the engine of evolution.
          </span>
        </div>
      </div>
    </div>
  );
}
