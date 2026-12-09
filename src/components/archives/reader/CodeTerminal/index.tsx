"use client";

import { useEffect, useRef, useState } from "react";
import { FaTerminal, FaCopy, FaCheck } from "react-icons/fa6";

type CodeTerminalProps = {
  code: string;
  language?: string;
};

export default function CodeTerminal({
  code,
  language = "text",
}: CodeTerminalProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const copyCode = async () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    try {
      await navigator.clipboard.writeText(code);

      setStatus("copied");
    } catch {
      setStatus("error");
    }

    timeoutRef.current = setTimeout(() => {
      setStatus("idle");
    }, 2000);
  };

  return (
    <div className='my-6 overflow-hidden border border-primary/25 bg-black font-sharetech'>
      {/* Terminal header */}

      <div className='flex flex-wrap items-center justify-between gap-3 border-b border-primary/20 bg-primary/5 px-4 py-3'>
        <div className='flex items-center gap-3 text-xs tracking-widest text-primary'>
          <FaTerminal aria-hidden='true' />

          {language.toUpperCase()}
        </div>

        <button
          type='button'
          onClick={copyCode}
          aria-label='Copy code'
          className='flex cursor-pointer items-center gap-2 border border-primary/20 px-3 py-1.5 text-xs text-primary transition-colors hover:bg-primary/10'
        >
          {status === "copied" ? (
            <FaCheck aria-hidden='true' />
          ) : (
            <FaCopy aria-hidden='true' />
          )}

          {status === "copied" ? "COPIED" : "COPY"}
        </button>

        <span role='status' className='sr-only'>
          {status === "copied"
            ? "Code copied to clipboard."
            : status === "error"
              ? "Unable to copy code."
              : ""}
        </span>
      </div>

      {/* Terminal content */}

      <pre className='m-0 overflow-x-auto p-5 text-sm leading-relaxed text-primary/90'>
        <code>{code}</code>
      </pre>

      {status === "error" && (
        <p className='px-5 pb-4 text-xs text-danger'>
          Clipboard unavailable. Copy the code manually.
        </p>
      )}

      {/* Terminal footer */}

      <div
        aria-hidden='true'
        className='flex items-center justify-between border-t border-primary/10 px-4 py-2 text-xs tracking-wider text-muted'
      >
        <span>CODE_BUFFER</span>

        <span className='text-primary/70'>READY_</span>
      </div>
    </div>
  );
}
