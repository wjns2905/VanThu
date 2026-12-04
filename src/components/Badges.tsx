import { ShieldCheck, ShieldAlert } from 'lucide-react';

export function VerifiedBadge({ verified }: { verified: boolean }) {
  if (verified) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-[var(--color-jade-300)] bg-[var(--color-jade-100)] px-2.5 py-0.5 text-xs font-semibold text-[var(--color-jade-900)]">
        <ShieldCheck className="h-3.5 w-3.5 text-[var(--color-jade-700)]" />
        Đã xác thực
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--color-cream-100)] px-2.5 py-0.5 text-xs font-medium text-[var(--color-ink-500)]">
      <ShieldAlert className="h-3.5 w-3.5" />
      Chưa xác thực
    </span>
  );
}

export function CompatibilityPill({ score }: { score: number }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-[var(--color-sky-100)] px-2.5 py-0.5 text-xs font-bold text-[var(--color-sky-800)]">
      Độ tương thích {score}%
    </span>
  );
}
