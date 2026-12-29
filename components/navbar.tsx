'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { GitHubIcon } from '@/components/landing/icons';

const GITHUB_URL = 'https://github.com/Rutetid/mockit';

const links = [
  { href: '/practice', label: 'Practice' },
  { href: '/feedback', label: 'Feedback' },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const onPractice = pathname === '/practice';

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:px-4 sm:pt-4">
      <nav
        className={`flex w-full max-w-5xl items-center justify-between rounded-full border py-1.5 pl-4 pr-1.5 transition-[background-color,border-color,box-shadow] duration-300 sm:pl-5 ${
          scrolled
            ? 'border-white/10 bg-zinc-950/75 shadow-[0_8px_32px_-8px_rgba(0,0,0,0.6)] backdrop-blur-xl'
            : 'border-white/[0.06] bg-zinc-950/40 backdrop-blur-md'
        }`}
      >
        <Link href="/" className="flex items-center gap-2 text-[15px] font-semibold tracking-tight text-white">
          <span className="grid size-6 place-items-center rounded-md bg-gradient-to-br from-orange-400 to-orange-700 text-[11px] font-bold text-white shadow-[0_0_16px_rgba(234,88,12,0.5)]">
            M
          </span>
          MockIt
        </Link>

        <div className="flex items-center gap-1">
          {links.map(l => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`hidden rounded-full px-3 py-1.5 text-sm transition-colors sm:block ${
                  active ? 'bg-white/[0.06] text-white' : 'text-zinc-400 hover:text-white'
                }`}
              >
                {l.label}
              </Link>
            );
          })}
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub repository"
            className="grid size-9 place-items-center rounded-full text-zinc-400 transition-colors hover:bg-white/5 hover:text-white"
          >
            <GitHubIcon className="size-[18px]" />
          </a>
          {onPractice ? (
            <Link
              href="/feedback"
              className="inline-flex h-9 items-center rounded-full border border-white/10 px-4 text-sm font-medium text-zinc-200 transition-colors hover:bg-white/[0.06] sm:hidden"
            >
              Feedback
            </Link>
          ) : (
            <Link
              href="/practice"
              className="group inline-flex h-9 items-center gap-1.5 rounded-full bg-white px-4 text-sm font-medium text-zinc-950 transition-colors hover:bg-zinc-200"
            >
              Practice
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}
