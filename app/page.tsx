import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Layers,
  PenLine,
  RotateCcw,
  Shuffle,
  Smartphone,
  Target,
  X,
} from 'lucide-react';
import { LandingNav } from '@/components/landing/landing-nav';
import { HeroDemo } from '@/components/landing/hero-demo';
import { DeveloperCard } from '@/components/landing/developer-card';
import { GitHubIcon } from '@/components/landing/icons';
import { subjects, getSubjectWeeks } from '@/lib/subjects';

const GITHUB_URL = 'https://github.com/Rutetid/mockit';

const totalQuestions = subjects.reduce((n, s) => n + s.questions.length, 0);
const allWeeks = [...new Set(subjects.flatMap(s => getSubjectWeeks(s)))];
const weekRange = `${Math.min(...allWeeks)}–${Math.max(...allWeeks)}`;

const stats = [
  { value: String(totalQuestions), label: 'Practice questions' },
  { value: String(subjects.length), label: 'Courses' },
  { value: weekRange, label: 'Weeks covered' },
  { value: '3', label: 'Practice modes' },
];

const steps = [
  {
    n: '01',
    title: 'Pick your course',
    body: 'Choose a subject. MockIt remembers it next time you visit, even on your phone.',
  },
  {
    n: '02',
    title: 'Select the weeks',
    body: 'Revise one week the night before, or pull every week together for a full review.',
  },
  {
    n: '03',
    title: 'Choose a mode and go',
    body: 'Learn with instant feedback, check yourself with a test, or sit a 75-question mock exam.',
  },
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-medium text-zinc-400">
      <span className="size-1.5 rounded-full bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.9)]" />
      {children}
    </span>
  );
}

function BentoCard({
  className = '',
  icon: Icon,
  title,
  body,
  children,
}: {
  className?: string;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  body: string;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-gradient-to-b from-white/[0.04] to-white/[0.01] p-6 transition-colors duration-300 hover:border-white/15 ${className}`}
    >
      <div className="pointer-events-none absolute -right-20 -top-20 size-56 rounded-full bg-orange-500/0 blur-3xl transition-colors duration-500 group-hover:bg-orange-500/10" />
      <div className="relative">
        <div className="mb-4 grid size-9 place-items-center rounded-lg border border-white/10 bg-white/[0.04] text-orange-300">
          <Icon className="size-[18px]" />
        </div>
        <h3 className="text-base font-semibold text-white">{title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">{body}</p>
      </div>
      {children && <div className="relative mt-6">{children}</div>}
    </div>
  );
}

export default function LandingPage() {
  return (
    <div className="landing relative min-h-screen overflow-x-clip bg-[#07070a] text-zinc-100 selection:bg-orange-500/30">
      <LandingNav />

      <main>
        {/* ───────────── Hero ───────────── */}
        <section className="relative px-6 pb-20 pt-36 sm:pt-44">
          {/* background: grid + aurora */}
          <div className="landing-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]" />
          <div className="landing-aurora pointer-events-none absolute left-1/2 top-[-12rem] h-[36rem] w-[60rem] -translate-x-1/2 rounded-full bg-[conic-gradient(from_180deg_at_50%_50%,rgba(234,88,12,0.35),rgba(251,191,36,0.12),rgba(124,58,237,0.18),rgba(234,88,12,0.35))] blur-[120px]" />

          <div className="relative mx-auto max-w-4xl text-center">
            <Link
              href="/practice"
              className="landing-fade-up group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] py-1 pl-1 pr-3 text-xs text-zinc-300 backdrop-blur transition-colors hover:border-white/20"
            >
              <span className="rounded-full bg-orange-500/15 px-2 py-0.5 font-medium text-orange-300">New</span>
              Weeks {weekRange} live for every course
              <ArrowRight className="size-3 text-zinc-500 transition-transform group-hover:translate-x-0.5" />
            </Link>

            <h1
              className="landing-fade-up mt-7 text-balance text-5xl font-semibold leading-[1.02] tracking-[-0.04em] text-white sm:text-7xl"
              style={{ animationDelay: '80ms' }}
            >
              Practice your MOOC exam
              <br className="hidden sm:block" />{' '}
              <span className="bg-gradient-to-r from-orange-300 via-orange-500 to-amber-300 bg-clip-text text-transparent">
                before you sit it.
              </span>
            </h1>

            <p
              className="landing-fade-up mx-auto mt-6 max-w-xl text-pretty text-base leading-relaxed text-zinc-400 sm:text-lg"
              style={{ animationDelay: '160ms' }}
            >
              {totalQuestions} week-by-week questions with instant feedback, self-tests and
              full mock exams. Free, open source, and no sign-up.
            </p>

            <div
              className="landing-fade-up mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
              style={{ animationDelay: '240ms' }}
            >
              <Link
                href="/practice"
                className="group relative inline-flex h-12 items-center gap-2 rounded-full bg-gradient-to-b from-orange-500 to-orange-600 px-7 text-[15px] font-medium text-white shadow-[0_0_0_1px_rgba(255,255,255,0.12)_inset,0_10px_40px_-10px_rgba(234,88,12,0.8)] transition-all hover:shadow-[0_0_0_1px_rgba(255,255,255,0.2)_inset,0_10px_50px_-8px_rgba(234,88,12,1)]"
              >
                Start practicing free
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-6 text-[15px] font-medium text-zinc-200 backdrop-blur transition-colors hover:border-white/20 hover:bg-white/[0.06]"
              >
                <GitHubIcon className="size-4" />
                Star on GitHub
              </a>
            </div>

            <ul
              className="landing-fade-up mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-zinc-500"
              style={{ animationDelay: '320ms' }}
            >
              {['No account needed', 'Works on mobile', 'Options reshuffled every attempt'].map(t => (
                <li key={t} className="flex items-center gap-1.5">
                  <Check className="size-3.5 text-orange-400" strokeWidth={2.5} />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="landing-fade-up relative mt-16 sm:mt-20" style={{ animationDelay: '420ms' }}>
            <HeroDemo />
          </div>
        </section>

        {/* ───────────── Courses strip ───────────── */}
        <section className="relative px-6 py-12">
          <div className="mx-auto max-w-5xl">
            <p className="text-center text-xs font-medium uppercase tracking-[0.2em] text-zinc-600">
              Courses you can practice today
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {subjects.map(s => (
                <Link
                  key={s.id}
                  href={`/practice?subject=${s.id}`}
                  className="group flex items-center gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4 transition-colors hover:border-white/15 hover:bg-white/[0.04]"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-xl">
                    {s.icon}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-white">{s.title}</p>
                    <p className="truncate text-xs text-zinc-500">{s.subtitle}</p>
                  </div>
                  <span className="shrink-0 rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-zinc-400">
                    {s.questions.length} Qs
                  </span>
                  <ArrowUpRight className="size-4 shrink-0 text-zinc-600 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ───────────── Features bento ───────────── */}
        <section id="features" className="relative scroll-mt-24 px-6 py-24">
          <div className="mx-auto max-w-5xl">
            <div className="mx-auto max-w-2xl text-center">
              <SectionLabel>Features</SectionLabel>
              <h2 className="mt-5 text-balance text-3xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
                Three ways to practice, one place to prepare
              </h2>
              <p className="mt-4 text-zinc-400">
                Move from learning the material to proving you know it, at your own pace.
              </p>
            </div>

            <div className="mt-14 grid gap-3 md:grid-cols-6">
              <BentoCard
                className="md:col-span-4"
                icon={BookOpen}
                title="Study mode"
                body="See the right answer the moment you choose. Ideal for working through a week for the first time."
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-3 rounded-lg border border-white/[0.07] px-3 py-2 text-sm text-zinc-500">
                    <span className="grid size-5 place-items-center rounded bg-rose-500/15 text-rose-300">
                      <X className="size-3" strokeWidth={3} />
                    </span>
                    Operant conditioning
                  </div>
                  <div className="flex items-center gap-3 rounded-lg border border-emerald-500/40 bg-emerald-500/[0.07] px-3 py-2 text-sm text-emerald-300">
                    <span className="grid size-5 place-items-center rounded bg-emerald-500/20">
                      <Check className="size-3" strokeWidth={3} />
                    </span>
                    Classical conditioning
                  </div>
                </div>
              </BentoCard>

              <BentoCard
                className="md:col-span-2"
                icon={Target}
                title="Exam mode"
                body="75 random questions drawn from every week, like the real thing."
              >
                <div className="flex items-end gap-1">
                  {[40, 65, 50, 80, 58, 90, 72].map((h, i) => (
                    <span
                      key={i}
                      className="flex-1 rounded-sm bg-gradient-to-t from-orange-600/40 to-orange-400/80"
                      style={{ height: `${h * 0.6}px` }}
                    />
                  ))}
                </div>
              </BentoCard>

              <BentoCard
                className="md:col-span-2"
                icon={PenLine}
                title="Test mode"
                body="Answer everything, submit once, and get your score with a full review."
              >
                <div className="flex items-baseline gap-1.5">
                  <span className="bg-gradient-to-b from-white to-zinc-500 bg-clip-text text-4xl font-semibold tracking-tight text-transparent">
                    8/10
                  </span>
                  <span className="text-xs text-zinc-500">Week 4</span>
                </div>
              </BentoCard>

              <BentoCard
                className="md:col-span-2"
                icon={RotateCcw}
                title="Retry what you missed"
                body="After a test, run only the questions you got wrong until they stick."
              />

              <BentoCard
                className="md:col-span-2"
                icon={Shuffle}
                title="Shuffled every time"
                body="Questions and options are reshuffled on each attempt, so you learn content, not positions."
              />

              <BentoCard
                className="md:col-span-3"
                icon={Layers}
                title="Practice by week"
                body="Choose any mix of weeks to focus your revision where you need it."
              >
                <div className="flex flex-wrap gap-1.5">
                  {allWeeks.map(w => (
                    <span
                      key={w}
                      className={`rounded-md border px-2 py-1 text-[11px] ${
                        [2, 3, 4, 7].includes(w)
                          ? 'border-orange-500/40 bg-orange-500/10 text-orange-200'
                          : 'border-white/[0.07] text-zinc-500'
                      }`}
                    >
                      W{w}
                    </span>
                  ))}
                </div>
              </BentoCard>

              <BentoCard
                className="md:col-span-3"
                icon={Smartphone}
                title="Made for your phone"
                body="Revise on the bus or between classes. Your course choice is saved on the device."
              />
            </div>
          </div>
        </section>

        {/* ───────────── How it works ───────────── */}
        <section id="how" className="relative scroll-mt-24 px-6 py-24">
          <div className="mx-auto max-w-5xl">
            <div className="mx-auto max-w-2xl text-center">
              <SectionLabel>How it works</SectionLabel>
              <h2 className="mt-5 text-balance text-3xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
                From zero to practicing in under a minute
              </h2>
            </div>

            <div className="relative mt-14 grid gap-3 md:grid-cols-3">
              <div className="pointer-events-none absolute left-0 right-0 top-[2.15rem] hidden h-px bg-gradient-to-r from-transparent via-white/15 to-transparent md:block" />
              {steps.map(s => (
                <div key={s.n} className="relative rounded-2xl border border-white/[0.07] bg-[#0b0b0f] p-6">
                  <span className="relative inline-grid h-8 place-items-center rounded-full border border-orange-500/30 bg-orange-500/10 px-3 font-mono text-xs text-orange-300">
                    {s.n}
                  </span>
                  <h3 className="mt-5 text-base font-semibold text-white">{s.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ───────────── Stats ───────────── */}
        <section className="px-6 py-12">
          <div className="mx-auto grid max-w-5xl grid-cols-2 overflow-hidden rounded-2xl border border-white/[0.07] md:grid-cols-4">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={`bg-white/[0.015] px-6 py-8 text-center ${i % 2 === 1 ? 'border-l border-white/[0.07]' : ''} ${i >= 2 ? 'border-t border-white/[0.07] md:border-t-0' : ''} ${i === 2 ? 'md:border-l' : ''}`}
              >
                <div className="bg-gradient-to-b from-white to-zinc-500 bg-clip-text text-4xl font-semibold tracking-tight text-transparent sm:text-5xl">
                  {s.value}
                </div>
                <div className="mt-2 text-xs uppercase tracking-wider text-zinc-500">{s.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ───────────── Open source ───────────── */}
        <section id="open-source" className="scroll-mt-24 px-6 py-24">
          <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-[#0b0b0f] p-8 sm:p-14">
            <div className="landing-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]" />
            <div className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-orange-600/25 blur-[100px]" />
            <div className="relative grid items-center gap-10 md:grid-cols-[1.4fr_1fr]">
              <div>
                <SectionLabel>Open source</SectionLabel>
                <h2 className="mt-5 text-balance text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
                  Built by students, improved by everyone
                </h2>
                <p className="mt-4 max-w-lg text-zinc-400">
                  Spotted a wrong answer, or want to add a new week or a whole new course?
                  MockIt lives on GitHub and every fix helps the next person preparing.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={GITHUB_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-medium text-zinc-950 transition-colors hover:bg-zinc-200"
                  >
                    <GitHubIcon className="size-4" />
                    View repository
                  </a>
                  <Link
                    href="/feedback"
                    className="inline-flex h-11 items-center gap-2 rounded-full border border-white/10 px-5 text-sm font-medium text-zinc-200 transition-colors hover:border-white/20 hover:bg-white/[0.04]"
                  >
                    Report an issue
                  </Link>
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-black/40 p-4 font-mono text-[12px] leading-relaxed text-zinc-500 backdrop-blur">
                <div className="mb-3 flex gap-1.5">
                  <span className="size-2 rounded-full bg-zinc-700" />
                  <span className="size-2 rounded-full bg-zinc-700" />
                  <span className="size-2 rounded-full bg-zinc-700" />
                </div>
                <p><span className="text-orange-400">$</span> git clone github.com/Rutetid/mockit</p>
                <p><span className="text-orange-400">$</span> npm install</p>
                <p><span className="text-orange-400">$</span> npm run dev</p>
                <p className="mt-2 text-emerald-400/80">✓ Ready on localhost:3000</p>
              </div>
            </div>
          </div>
        </section>

        {/* ───────────── Final CTA ───────────── */}
        <section className="relative px-6 pb-28 pt-8">
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[28rem] bg-[radial-gradient(50%_60%_at_50%_100%,rgba(234,88,12,0.22),transparent)]" />
          <div className="relative mx-auto max-w-3xl text-center">
            <h2 className="text-balance text-4xl font-semibold tracking-[-0.04em] text-white sm:text-6xl">
              Your exam is coming.
              <br />
              <span className="text-zinc-500">Start revising today.</span>
            </h2>
            <Link
              href="/practice"
              className="group mt-10 inline-flex h-12 items-center gap-2 rounded-full bg-gradient-to-b from-orange-500 to-orange-600 px-7 text-[15px] font-medium text-white shadow-[0_0_0_1px_rgba(255,255,255,0.12)_inset,0_10px_40px_-10px_rgba(234,88,12,0.8)] transition-all hover:shadow-[0_0_0_1px_rgba(255,255,255,0.2)_inset,0_10px_50px_-8px_rgba(234,88,12,1)]"
            >
              Start practicing free
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </section>

        {/* ───────────── Footer ───────────── */}
        <footer className="border-t border-white/[0.06] px-6 py-10">
          <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 sm:flex-row">
            <DeveloperCard />
            <div className="flex flex-col items-center gap-2 text-xs text-zinc-600 sm:items-end">
              <div className="flex gap-5 text-zinc-500">
                <Link href="/practice" className="hover:text-white">Practice</Link>
                <Link href="/feedback" className="hover:text-white">Feedback</Link>
                <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white">GitHub</a>
              </div>
              <p>© {new Date().getFullYear()} MockIt. Free for every student.</p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
