'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { GhostButton, PrimaryButton } from './quiz-header';

export function SubmitDialog({
  open,
  onOpenChange,
  answered,
  total,
  onConfirm,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  answered: number;
  total: number;
  onConfirm: () => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="rounded-2xl border border-white/10 bg-zinc-950 p-6 ring-0 sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-lg text-white">Submit with questions left?</DialogTitle>
          <DialogDescription className="text-zinc-400">
            You&apos;ve answered {answered} of {total}. Unanswered questions count as wrong.
          </DialogDescription>
        </DialogHeader>
        <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-orange-600 to-amber-400"
            style={{ width: `${total ? (answered / total) * 100 : 0}%` }}
          />
        </div>
        <DialogFooter className="-mx-6 -mb-6 mt-2 gap-2 rounded-b-2xl border-white/[0.06] bg-white/[0.02] px-6 py-4 sm:gap-2">
          <GhostButton onClick={() => onOpenChange(false)} className="h-10 px-5 text-sm">
            Keep answering
          </GhostButton>
          <PrimaryButton onClick={onConfirm} className="h-10 px-5 text-sm">
            Submit anyway
          </PrimaryButton>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
