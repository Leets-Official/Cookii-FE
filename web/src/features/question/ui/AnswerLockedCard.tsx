import { cn } from '@/shared/lib/utils';

interface AnswerLockedCardProps {
  className?: string;
}

export function AnswerLockedCard({ className }: AnswerLockedCardProps) {
  return (
    <div
      className={cn(
        'flex min-h-24 w-full flex-col items-center gap-1.5 rounded-[12px] bg-muted px-4 pt-[17px] pb-4 text-center font-noto text-[13px] leading-[18px] text-subtle-foreground',
        className,
      )}
    >
      <svg
        aria-hidden="true"
        className="h-5 w-4 shrink-0 text-muted-foreground"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        viewBox="0 0 16 20"
      >
        <rect x="1" y="8" width="14" height="11" rx="2" />
        <path d="M4 8V5a4 4 0 0 1 8 0v3" />
      </svg>
      <p>
        연인의 답변이 궁금하다면
        <br />
        먼저 답변해 주세요
      </p>
    </div>
  );
}
