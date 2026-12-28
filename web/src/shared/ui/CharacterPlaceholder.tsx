import { cn } from '@/shared/lib/utils';

interface CharacterPlaceholderProps {
  className?: string;
}

export function CharacterPlaceholder({ className }: CharacterPlaceholderProps) {
  return (
    <div
      className={cn(
        'relative flex size-45 items-center justify-center text-[15px] leading-[18px] font-bold text-muted-foreground',
        className,
      )}
    >
      <svg
        aria-hidden="true"
        className="absolute inset-0 size-full fill-muted text-faint-foreground"
        viewBox="0 0 180 180"
      >
        <circle
          cx="90"
          cy="90"
          r="88.5"
          stroke="currentColor"
          strokeDasharray="6 4"
          strokeWidth="1.5"
        />
      </svg>
      <span className="relative pb-px">캐릭터</span>
    </div>
  );
}
