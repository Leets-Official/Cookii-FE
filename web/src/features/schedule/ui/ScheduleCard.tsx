import { cn } from '@/shared/lib/utils';

interface ScheduleCardProps {
  title: string;
  time: string;
  location?: string;
  participant?: string;
  className?: string;
}

export function ScheduleCard({ title, time, location, participant, className }: ScheduleCardProps) {
  return (
    <div
      className={cn(
        'flex min-h-16 items-center gap-3 rounded-[18px] border border-input bg-card px-[15px] py-2.5 font-[family-name:var(--font-noto,var(--font-sans))] text-card-foreground',
        className,
      )}
    >
      <div className="grid min-w-0 flex-1 gap-0.5 wrap-break-word">
        <p className="text-sm leading-5 font-bold">{title}</p>
        <p className="text-[11px] leading-4 text-muted-foreground">
          {[time, location].filter(Boolean).join(' · ')}
        </p>
      </div>
      {participant && (
        <span className="inline-flex min-h-6 items-center rounded-full border border-input bg-muted px-[9px] py-0.5 text-[11px] leading-4">
          {participant}
        </span>
      )}
    </div>
  );
}
