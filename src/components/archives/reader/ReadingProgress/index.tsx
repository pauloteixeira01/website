"use client";

import { useEffect, useState } from "react";

type ReadingProgressProps = {
  targetId: string;
};

export default function ReadingProgress({ targetId }: ReadingProgressProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const target = document.getElementById(targetId);

    if (!target) return;

    const updateProgress = () => {
      const rect = target.getBoundingClientRect();

      const headerHeight =
        document.querySelector("body > header")?.getBoundingClientRect()
          .height ?? 0;

      const availableHeight = window.innerHeight - headerHeight;

      const scrollableHeight = rect.height - availableHeight;

      if (scrollableHeight <= 0) {
        setProgress(rect.bottom <= window.innerHeight ? 100 : 0);

        return;
      }

      const distance = headerHeight - rect.top;

      const percentage = (distance / scrollableHeight) * 100;

      setProgress(Math.round(Math.min(100, Math.max(0, percentage))));
    };

    const observer = new ResizeObserver(updateProgress);

    observer.observe(target);

    updateProgress();

    window.addEventListener("scroll", updateProgress, {
      passive: true,
    });

    window.addEventListener("resize", updateProgress);

    return () => {
      observer.disconnect();

      window.removeEventListener("scroll", updateProgress);

      window.removeEventListener("resize", updateProgress);
    };
  }, [targetId]);

  return (
    <div className='border border-primary/20 bg-background/95 px-5 py-3 backdrop-blur-md'>
      <div className='mb-2 flex items-center justify-between gap-4 text-xs tracking-widest'>
        <span className='text-muted'>READING_PROGRESS</span>

        <span className='text-primary'>
          {String(progress).padStart(3, "0")}%
        </span>
      </div>

      <div
        role='progressbar'
        aria-label='Article reading progress'
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
        className='h-1.5 overflow-hidden bg-primary/10'
      >
        <div
          className='h-full bg-primary shadow-neon-green transition-[width] duration-150 motion-reduce:transition-none'
          style={{
            width: `${progress}%`,
          }}
        />
      </div>
    </div>
  );
}
