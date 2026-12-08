import Link from "next/link";
import { FaTerminal } from "react-icons/fa6";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className='relative z-10 w-full border-t border-primary/20 bg-background/95'>
      <div className='mx-auto max-w-400 px-5 lg:px-10'>
        {/* System information */}

        <div className='flex flex-col justify-between gap-6 py-6 sm:flex-row sm:items-center'>
          {/* Identity */}

          <div className='flex items-center gap-4'>
            <div className='flex size-10 items-center justify-center border border-primary/30 bg-primary/5 text-primary'>
              <FaTerminal aria-hidden='true' />
            </div>

            <div>
              <Link
                href='/'
                className='font-orbitron text-sm font-bold tracking-widest text-primary'
              >
                MY WORLD
              </Link>

              <p className='mt-1 text-xs tracking-wider text-muted'>
                INDEPENDENT DIGITAL TERRITORY
              </p>
            </div>
          </div>

          {/* Network status */}

          <div className='space-y-2 text-xs tracking-widest'>
            <div className='flex items-center gap-3'>
              <span className='text-muted'>NETWORK STATUS:</span>

              <span className='size-2 rounded-full bg-primary shadow-neon-green' />

              <span className='text-primary'>ONLINE</span>
            </div>

            <div className='flex flex-wrap gap-4 text-muted'>
              <span>
                NODE: <span className='text-primary'>001</span>
              </span>

              <span>
                SYSTEM: <span className='text-secondary'>OPERATIONAL</span>
              </span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}

        <div className='flex flex-wrap items-center justify-between gap-4 border-t border-primary/10 py-4 text-xs tracking-wider text-muted'>
          <span>© {year} Paulo Teixeira</span>

          <span className='text-primary/70'>
            END OF TRANSMISSION
            <span className='terminal-cursor' aria-hidden='true'>
              _
            </span>
          </span>
        </div>
      </div>
    </footer>
  );
}
