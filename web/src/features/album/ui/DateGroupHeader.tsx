import { cn } from '@/shared/lib/utils';

interface DateGroupHeaderProps {
  date: string;
  count: number;
  className?: string;
}

export function DateGroupHeader({ date, count, className }: DateGroupHeaderProps) {
  return (
    <div className={cn('flex h-6 w-full items-start justify-between pt-[3px]', className)}>
      <h2 className="text-sm leading-[17px] font-bold text-foreground">{date}</h2>
      <span className="pt-px text-xs leading-[14px] text-muted-foreground">{count}개</span>
    </div>
  );
}
