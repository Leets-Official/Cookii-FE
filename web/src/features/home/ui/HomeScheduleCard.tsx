import { cn } from '@/shared/lib/utils';

interface HomeScheduleCardProps {
  date: string;
  title: string;
  dDay: string;
  className?: string;
}

export function HomeScheduleCard({ date, title, dDay, className }: HomeScheduleCardProps) {
  return (
    <div
      className={cn(
        'flex h-12 w-full items-start justify-between gap-3 rounded-[12px/7px] border bg-card pt-2 pr-[13px] pl-[15px] text-sm leading-[17px] font-bold text-card-foreground',
        className,
      )}
    >
      <p className="min-w-0 truncate text-subtle-foreground">
        {date} {title}
      </p>
      <p className="shrink-0">{dDay}</p>
    </div>
  );
}
