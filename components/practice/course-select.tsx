'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import type { Subject } from '@/lib/subjects';

interface CourseSelectProps {
  subjects: Subject[];
  value: string;
  onChange: (id: string) => void;
}

export function CourseSelect({ subjects, value, onChange }: CourseSelectProps) {
  const [open, setOpen] = useState(false);
  const [highlight, setHighlight] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listId = useId();

  const selected = subjects.find(s => s.id === value) ?? subjects[0];

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  const openList = () => {
    setHighlight(Math.max(0, subjects.findIndex(s => s.id === value)));
    setOpen(true);
  };

  const choose = (id: string) => {
    onChange(id);
    setOpen(false);
    buttonRef.current?.focus();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) {
        e.preventDefault();
        openList();
      }
      return;
    }
    if (e.key === 'Escape') {
      e.preventDefault();
      setOpen(false);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlight(h => (h + 1) % subjects.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlight(h => (h - 1 + subjects.length) % subjects.length);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      choose(subjects[highlight].id);
    } else if (e.key === 'Tab') {
      setOpen(false);
    }
  };

  return (
    <div ref={rootRef} className="relative z-30">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKeyDown}
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open ? `${listId}-${highlight}` : undefined}
        className={`flex w-full items-center gap-3 rounded-xl border p-2.5 pr-3.5 text-left transition-all ${
          open
            ? 'border-orange-500/50 bg-white/[0.04] shadow-[0_0_0_3px_rgba(249,115,22,0.08)]'
            : 'border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]'
        }`}
      >
        <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.04] text-lg" aria-hidden="true">
          {selected.icon}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-medium text-white">{selected.title}</span>
          <span className="block truncate text-xs text-zinc-500">
            {selected.questions.length} questions · {selected.subtitle}
          </span>
        </span>
        <ChevronDown className={`size-4 shrink-0 text-zinc-500 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>

      <ul
        id={listId}
        role="listbox"
        aria-label="Course"
        className={`absolute inset-x-0 top-full mt-2 origin-top overflow-hidden rounded-xl border border-white/10 bg-zinc-950/95 p-1.5 shadow-[0_24px_60px_-12px_rgba(0,0,0,0.9)] backdrop-blur-xl transition-[opacity,transform] duration-150 ease-out ${
          open ? 'scale-100 opacity-100' : 'pointer-events-none -translate-y-1 scale-[0.98] opacity-0'
        }`}
      >
        {subjects.map((s, i) => {
          const isSelected = s.id === value;
          return (
            <li
              key={s.id}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={isSelected}
              onPointerEnter={() => setHighlight(i)}
              onClick={() => choose(s.id)}
              className={`flex cursor-pointer items-center gap-3 rounded-lg px-2.5 py-2.5 transition-colors ${
                i === highlight ? 'bg-white/[0.06]' : ''
              }`}
            >
              <span className="grid size-8 shrink-0 place-items-center rounded-md border border-white/10 bg-white/[0.04]" aria-hidden="true">
                {s.icon}
              </span>
              <span className="min-w-0 flex-1">
                <span className={`block truncate text-sm font-medium ${isSelected ? 'text-orange-300' : 'text-white'}`}>{s.title}</span>
                <span className="block text-xs text-zinc-500">{s.questions.length} questions</span>
              </span>
              {isSelected && <Check className="size-4 shrink-0 text-orange-400" strokeWidth={2.5} />}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
