import { Button } from '@/shared/ui/button';
import { cn } from '@/shared/lib/utils';

interface HomeEmptyCardProps {
  message?: string;
  actionLabel?: string;
  onAction: () => void;
  className?: string;
}

export function HomeEmptyCard({
  message = '아직 연결된 연인이 없어요',
  actionLabel = '연인을 초대해 보세요',
  onAction,
  className,
}: HomeEmptyCardProps) {
  return (
    <section
      className={cn(
        'relative flex min-h-32 w-full flex-col items-center gap-3 rounded-[12px] bg-card px-4 pt-8.5 pb-5.5 text-center',
        className,
      )}
    >
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 size-full overflow-visible text-input"
        fill="none"
      >
        <rect
          width="100%"
          height="100%"
          rx="12"
          stroke="currentColor"
          strokeDasharray="6 4"
          strokeWidth="1.5"
        />
      </svg>
      <p className="text-[13px] leading-5 text-muted-foreground">{message}</p>
      <Button
        type="button"
        variant="outline"
        size="cta-sm"
        className="h-10 min-w-50 pb-0.5 rounded-md border bg-muted"
        onClick={onAction}
      >
        {actionLabel}
      </Button>
    </section>
  );
}
