"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaBars, FaTerminal } from "react-icons/fa6";
import { BsXLg } from "react-icons/bs";

const navigation = [
  {
    id: "01",
    label: "TERMINAL",
    href: "/",
  },
  {
    id: "02",
    label: "EXPERIMENTS",
    href: "/project",
  },
  {
    id: "03",
    label: "ARCHIVES",
    href: "/articles",
  },
  {
    id: "04",
    label: "CONNECT",
    href: "/contact",
  },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/" || pathname === "/home";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <header className='fixed inset-x-0 top-0 z-50 border-b border-primary/30 bg-background/95 backdrop-blur-md'>
      <div className='mx-auto flex h-20 max-w-400 items-center justify-between gap-6 px-5 lg:px-10'>
        {/* Identity */}

        <Link
          href='/'
          onClick={() => setOpen(false)}
          className='group flex shrink-0 items-center gap-4'
        >
          <div className='flex size-11 items-center justify-center border border-primary/50 bg-primary/5 text-xl text-primary shadow-neon-green transition-colors group-hover:bg-primary/15'>
            <FaTerminal aria-hidden='true' />
          </div>

          <div className='flex flex-col'>
            <span className='font-orbitron text-lg font-bold tracking-widest text-primary'>
              MY WORLD
            </span>

            <span className='text-[10px] tracking-[0.25em] text-muted'>
              UNDERGROUND CYBERSPACE
            </span>
          </div>
        </Link>

        {/* Desktop navigation */}

        <nav
          aria-label='Main navigation'
          className='hidden items-center gap-2 lg:flex'
        >
          {navigation.map(({ id, label, href }) => (
            <Link
              key={href}
              href={href}
              aria-current={isActive(href) ? "page" : undefined}
              className={`relative border px-4 py-3 text-sm tracking-wider transition-colors duration-200 ${
                isActive(href)
                  ? "border-primary/50 bg-primary/10 text-primary"
                  : "border-transparent text-muted hover:border-primary/30 hover:bg-primary/5 hover:text-primary"
              }`}
            >
              <span className='mr-2 text-primary/60'>{`${id}//`}</span>

              {label}
            </Link>
          ))}
        </nav>

        {/* System status */}

        <div className='hidden shrink-0 items-center gap-2 xl:flex'>
          <span className='size-2 rounded-full bg-primary shadow-neon-green' />

          <span className='text-xs tracking-widest text-primary'>ONLINE</span>
        </div>

        {/* Mobile menu button */}

        <button
          type='button'
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls='mobile-navigation'
          onClick={() => setOpen((previous) => !previous)}
          className='flex size-11 cursor-pointer items-center justify-center border border-primary/40 text-xl text-primary transition-colors hover:bg-primary/10 lg:hidden'
        >
          {open ? <BsXLg /> : <FaBars />}
        </button>
      </div>

      {/* System information bar */}

      <div className='border-t border-primary/10 bg-primary/3'>
        <div className='mx-auto flex h-7 max-w-400 items-center justify-between px-5 text-[10px] tracking-widest lg:px-10'>
          <span className='text-primary/70'>SYS://PERSONAL_NETWORK</span>

          <span className='hidden text-muted sm:block'>
            CONNECTION ESTABLISHED
          </span>

          <span className='text-primary'>[ ONLINE ]</span>
        </div>
      </div>

      {/* Mobile navigation */}

      <nav
        id='mobile-navigation'
        aria-label='Mobile navigation'
        hidden={!open}
        className='absolute inset-x-0 top-full max-h-[calc(100dvh-6.75rem)] overflow-y-auto border-b border-primary/30 bg-background p-5 lg:hidden'
      >
        <div className='flex flex-col gap-3'>
          {navigation.map(({ id, label, href }) => (
            <Link
              key={href}
              href={href}
              aria-current={isActive(href) ? "page" : undefined}
              onClick={() => setOpen(false)}
              className={`border p-4 tracking-widest transition-colors ${
                isActive(href)
                  ? "border-primary/50 bg-primary/10 text-primary"
                  : "border-border text-muted hover:border-primary/40 hover:text-primary"
              }`}
            >
              <span className='mr-3 text-primary/60'>{`${id}//`}</span>

              {label}
            </Link>
          ))}
        </div>

        <div className='mt-6 border-t border-primary/20 pt-4 text-xs tracking-widest text-primary'>
          &gt; CONNECTION ESTABLISHED_
        </div>
      </nav>
    </header>
  );
}
