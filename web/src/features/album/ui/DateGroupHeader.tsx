import { cn } from '@/shared/lib/utils';

interface DateGroupHeaderProps {
  date: string;
  count: number;
  className?: string;
}

export function DateGroupHeader({ date, count, className }: DateGroupHeaderProps) {
  return (
    <div className={cn('flex flex-col gap-0.5 text-left', className)}>
      <h2 className="text-sm leading-[17px] font-bold text-foreground">{date}</h2>
      <span className="text-[11px] leading-3.5 text-faint-foreground">{count}장</span>
    </div>
  );
}
