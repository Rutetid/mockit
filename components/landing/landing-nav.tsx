'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { GitHubIcon } from './icons';

const GITHUB_URL = 'https://github.com/Rutetid/mockit';

export function LandingNav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      <nav
        className={`flex w-full max-w-5xl items-center justify-between rounded-full border px-3 py-2 pl-5 transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? 'border-white/10 bg-zinc-950/70 shadow-[0_8px_32px_-8px_rgba(0,0,0,0.6)] backdrop-blur-xl'
            : 'border-transparent bg-transparent'
        }`}
      >
        <Link href="/" className="flex items-center gap-2 text-[15px] font-semibold tracking-tight text-white">
          <span className="grid size-6 place-items-center rounded-md bg-gradient-to-br from-orange-400 to-orange-700 text-[11px] font-bold text-white shadow-[0_0_16px_rgba(234,88,12,0.5)]">
            M
          </span>
          MockIt
        </Link>

        <div className="hidden items-center gap-7 text-sm text-zinc-400 md:flex">
          <a href="#features" className="transition-colors hover:text-white">Features</a>
          <a href="#how" className="transition-colors hover:text-white">How it works</a>
          <a href="#open-source" className="transition-colors hover:text-white">Open source</a>
          <Link href="/feedback" className="transition-colors hover:text-white">Feedback</Link>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub repository"
            className="grid size-9 place-items-center rounded-full text-zinc-400 transition-colors hover:bg-white/5 hover:text-white"
          >
            <GitHubIcon className="size-[18px]" />
          </a>
          <Link
            href="/practice"
            className="group inline-flex h-9 items-center gap-1.5 rounded-full bg-white px-4 text-sm font-medium text-zinc-950 transition-colors hover:bg-zinc-200"
          >
            Start practicing
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </nav>
    </header>
  );
}
