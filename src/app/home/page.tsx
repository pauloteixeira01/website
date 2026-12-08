import Link from "next/link";
import {
  FaTerminal,
  FaArrowRight,
  FaMicrochip,
  FaDatabase,
} from "react-icons/fa6";

import BootSequence from "@/components/cyberpunk/BootSequence";
import VisualFeed from "@/components/cyberpunk/VisualFeed";
import GlitchText from "@/components/cyberpunk/GlitchText";

export default function Home() {
  return (
    <section className='mx-auto flex w-full max-w-400 flex-1 flex-col justify-center px-5 py-4 lg:px-10 lg:py-4'>
      {/* Terminal window */}

      <div className='cyber-panel'>
        {/* Terminal header */}

        <div className='flex items-center justify-between gap-4 border-b border-primary/20 bg-primary/5 px-5 py-4'>
          <div className='flex items-center gap-3 text-primary'>
            <FaTerminal aria-hidden='true' />

            <span className='text-sm tracking-widest'>ROOT_TERMINAL</span>
          </div>

          <div className='flex items-center gap-2 text-xs tracking-widest text-primary'>
            <span className='size-2 rounded-full bg-primary shadow-neon-green' />
            ACTIVE
          </div>
        </div>

        {/* Terminal content */}

        <div className='grid items-center gap-6 p-5 md:p-6 lg:grid-cols-[1.2fr_1fr] lg:p-8'>
          {/* Left section */}

          <div className='flex min-w-0 flex-col'>
            {/* Boot sequence */}

            <div className='mb-6'>
              <BootSequence />
            </div>

            {/* Network identification */}

            <p className='mb-4 text-xs tracking-[0.35em] text-secondary'>
              {"// PERSONAL_NETWORK"}
            </p>

            {/* Main heading */}

            <h1 className='font-orbitron text-3xl leading-tight font-bold tracking-wide sm:text-4xl xl:text-5xl'>
              WELCOME TO
              <span className='neon-text mt-3 block'>
                <GlitchText text='MY DIGITAL' />
              </span>
              <span className='neon-text block'>
                <GlitchText text='WORLD' />
                <span className='terminal-cursor' aria-hidden='true'>
                  _
                </span>
              </span>
            </h1>

            {/* Introduction */}

            <p className='mt-5 max-w-xl text-lg leading-relaxed text-muted'>
              An independent node within the vast digital universe.
            </p>

            <p className='mt-4 max-w-xl leading-relaxed text-muted'>
              Exploring technology, artificial intelligence, robotics, science
              fiction, and the boundaries between humanity and machines.
            </p>

            {/* Navigation actions */}

            <div className='mt-6 flex flex-wrap gap-4'>
              <Link
                href='/articles'
                className='group flex items-center justify-center gap-3 border border-primary bg-primary/10 px-6 py-4 text-sm tracking-widest text-primary transition-colors hover:bg-primary hover:text-background'
              >
                <FaDatabase aria-hidden='true' />
                ACCESS ARCHIVES
                <FaArrowRight
                  aria-hidden='true'
                  className='transition-transform group-hover:translate-x-1'
                />
              </Link>

              <Link
                href='/project'
                className='flex items-center justify-center gap-3 border border-secondary/40 px-6 py-4 text-sm tracking-widest text-secondary transition-colors hover:border-secondary hover:bg-secondary/10'
              >
                <FaMicrochip aria-hidden='true' />
                EXPERIMENTS
              </Link>
            </div>
          </div>

          {/* Right section — Visual feed */}

          <VisualFeed />
        </div>

        {/* Terminal footer */}

        <div className='flex flex-wrap items-center justify-between gap-4 border-t border-primary/20 bg-primary/3 px-5 py-4 text-xs tracking-widest text-muted'>
          <span>
            NODE: <span className='text-primary'>001</span>
          </span>

          <span>
            NETWORK: <span className='text-secondary'>CYBERSPACE</span>
          </span>

          <span>
            STATUS: <span className='text-primary'>ONLINE</span>
          </span>
        </div>
      </div>

      {/* Secondary information */}
    </section>
  );
}
