import { cn } from '@/shared/lib/utils';

interface QuestionHeaderProps {
  onBack: () => void;
  title?: string;
  actionLabel?: string;
  onAction?: () => void;
  actionDisabled?: boolean;
  className?: string;
}

export function QuestionHeader({
  onBack,
  title = 'Cookii',
  actionLabel = '저장',
  onAction,
  actionDisabled = false,
  className,
}: QuestionHeaderProps) {
  return (
    <header
      className={cn(
        'relative flex h-14 w-full items-center justify-between border-b border-muted bg-background pt-px',
        className,
      )}
    >
      <button
        type="button"
        aria-label="뒤로 가기"
        className="flex size-11 items-center justify-center rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        onClick={onBack}
      >
        <svg
          aria-hidden="true"
          className="size-6"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.8"
          viewBox="0 0 24 24"
        >
          <path d="M18 12H8m5-5-5 5 5 5" />
        </svg>
      </button>
      <h1 className="pointer-events-none absolute inset-x-16 top-4 truncate text-center text-lg leading-[22px] font-bold tracking-[0.03em]">
        {title}
      </h1>
      {onAction && (
        <button
          type="button"
          className="mr-3 h-11 rounded-md px-3 pb-[2.5px] font-noto text-sm leading-[17px] font-bold outline-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50"
          disabled={actionDisabled}
          onClick={onAction}
        >
          {actionLabel}
        </button>
      )}
    </header>
  );
}
