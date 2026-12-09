"use client";

import { useEffect, useState } from "react";
import { FaListUl, FaAngleRight } from "react-icons/fa6";

type Heading = {
  id: string;
  title: string;
};

type TableOfContentsProps = {
  targetId: string;
  articleId: string;
};

export default function TableOfContents({
  targetId,
  articleId,
}: TableOfContentsProps) {
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    const container = document.getElementById(targetId);

    if (!container) return;

    const elements = Array.from(
      container.querySelectorAll<HTMLHeadingElement>("h2"),
    );

    const items = elements.map((element, index) => {
      if (!element.id) {
        element.id = `${articleId.toLowerCase()}-section-${index + 1}`;
      }

      return {
        id: element.id,
        title: element.textContent?.trim() ?? "",
      };
    });

    const updateActiveHeading = () => {
      const offset = 200;

      let current = "";

      for (const element of elements) {
        if (element.getBoundingClientRect().top <= offset) {
          current = element.id;
        } else {
          break;
        }
      }

      setActiveId(current);
    };

    const frame = requestAnimationFrame(() => {
      setHeadings(items);
      updateActiveHeading();
    });

    window.addEventListener("scroll", updateActiveHeading, {
      passive: true,
    });

    window.addEventListener("resize", updateActiveHeading);

    return () => {
      cancelAnimationFrame(frame);

      window.removeEventListener("scroll", updateActiveHeading);

      window.removeEventListener("resize", updateActiveHeading);
    };
  }, [targetId, articleId]);

  if (headings.length === 0) {
    return null;
  }

  return (
    <nav aria-label='Article table of contents' className='cyber-panel'>
      {/* Index header */}

      <div className='flex items-center gap-3 border-b border-primary/20 bg-primary/5 px-4 py-4 text-xs tracking-widest text-primary'>
        <FaListUl aria-hidden='true' />
        RECORD_INDEX
      </div>

      {/* Article sections */}

      <ol className='max-h-[calc(100dvh-340px)] space-y-1 overflow-y-auto p-2'>
        {headings.map((heading, index) => {
          const isActive = activeId === heading.id;

          return (
            <li key={heading.id}>
              <a
                href={`#${heading.id}`}
                aria-current={isActive ? "location" : undefined}
                className={`group flex items-start gap-3 border-l-2 px-3 py-2 text-sm leading-relaxed transition-colors ${
                  isActive
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-transparent text-foreground/70 hover:border-primary/30 hover:bg-primary/5 hover:text-foreground"
                }`}
              >
                <span className='shrink-0 text-xs text-primary/60'>
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className='min-w-0 flex-1'>{heading.title}</span>

                {isActive && (
                  <FaAngleRight
                    aria-hidden='true'
                    className='mt-1 shrink-0 text-primary'
                  />
                )}
              </a>
            </li>
          );
        })}
      </ol>

      {/* Index footer */}

      <div className='space-y-2 border-t border-primary/20 bg-primary/5 px-4 py-4 text-xs tracking-wider text-muted'>
        <p>
          RECORD: <span className='text-primary'>{articleId}</span>
        </p>

        <p>
          SECTIONS:{" "}
          <span className='text-secondary'>
            {String(headings.length).padStart(3, "0")}
          </span>
        </p>

        <p>
          STATUS: <span className='text-primary'>DECRYPTED</span>
        </p>
      </div>
    </nav>
  );
}
