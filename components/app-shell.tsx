import type { ReactNode } from 'react';
import { Navbar } from '@/components/navbar';

/** Shared page frame for app screens: dark canvas, soft glow, faint grid, pill navbar. */
export function AppShell({ children, glow = true }: { children: ReactNode; glow?: boolean }) {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#07070a] text-zinc-100 selection:bg-orange-500/30">
      {glow && (
        <>
          <div className="landing-grid pointer-events-none absolute inset-x-0 top-0 h-[32rem] [mask-image:radial-gradient(ellipse_60%_70%_at_50%_0%,black,transparent)]" />
          <div className="pointer-events-none absolute left-1/2 top-[-14rem] h-[28rem] w-[48rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(234,88,12,0.22),transparent)] blur-3xl" />
        </>
      )}
      <Navbar />
      <main className="relative px-4 pb-16 pt-24 sm:pt-28">{children}</main>
    </div>
  );
}

export function PageLoading() {
  return (
    <div className="grid min-h-screen place-items-center bg-[#07070a]">
      <div className="flex items-center gap-3 text-sm text-zinc-500">
        <span className="size-4 animate-spin rounded-full border-2 border-white/10 border-t-orange-500" />
        Loading…
      </div>
    </div>
  );
}
