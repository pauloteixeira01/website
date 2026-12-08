import Image from "next/image";

export default function VisualFeed() {
  return (
    <div className='min-w-0 border border-primary/30 bg-black'>
      {/* Feed header */}

      <div className='flex items-center justify-between gap-3 border-b border-primary/20 bg-primary/5 px-4 py-3'>
        <span className='text-xs tracking-widest text-primary'>
          VISUAL_FEED_01
        </span>

        <span className='text-xs text-secondary'>[ LIVE ]</span>
      </div>

      {/* Feed display */}

      <div className='cyber-scanlines relative flex h-72 w-full items-center justify-center overflow-hidden bg-black sm:h-80 lg:h-[clamp(240px,38dvh,420px)]'>
        <Image
          src='/img/woman.gif'
          alt='Animated digital figure composed of green characters'
          width={500}
          height={500}
          className='h-full w-full object-contain'
          unoptimized
        />

        {/* Scanner */}

        <div aria-hidden='true' className='visual-feed-scanner' />

        {/* Corner markers */}

        <span
          aria-hidden='true'
          className='absolute top-4 left-4 size-6 border-t border-l border-primary'
        />

        <span
          aria-hidden='true'
          className='absolute top-4 right-4 size-6 border-t border-r border-primary'
        />

        <span
          aria-hidden='true'
          className='absolute bottom-4 left-4 size-6 border-b border-l border-primary'
        />

        <span
          aria-hidden='true'
          className='absolute right-4 bottom-4 size-6 border-r border-b border-primary'
        />

        {/* Digital telemetry */}

        <div
          aria-hidden='true'
          className='absolute top-12 left-5 space-y-1 text-[10px] tracking-widest text-primary/60'
        >
          <p>ENTITY: 001</p>
          <p>TYPE: DIGITAL</p>
          <p>SCAN: ACTIVE</p>
        </div>

        <div
          aria-hidden='true'
          className='absolute right-5 bottom-12 space-y-1 text-right text-[10px] tracking-widest text-primary/60'
        >
          <p>X: 010011</p>
          <p>Y: 101101</p>
          <p>Z: 001011</p>
        </div>

        {/* Signal indicator */}

        <div
          aria-hidden='true'
          className='absolute bottom-12 left-5 flex h-8 items-end gap-1'
        >
          {Array.from({ length: 8 }, (_, index) => (
            <span
              key={index}
              className='signal-bar w-1 bg-primary'
              style={{
                animationDelay: `${index * 120}ms`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Feed footer */}

      <div className='flex flex-wrap items-center justify-between gap-3 border-t border-primary/20 px-4 py-3 text-xs'>
        <span className='text-muted'>SIGNAL: STABLE</span>

        <span className='text-primary'>FEED_ACTIVE</span>
      </div>
    </div>
  );
}
