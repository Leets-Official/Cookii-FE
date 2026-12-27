import type { ComponentProps } from 'react';
import placeholderDown from '@/shared/assets/ui/calendar_placeholder_down.svg';
import placeholderUp from '@/shared/assets/ui/calendar_placeholder_up.svg';
import { cn } from '@/shared/lib/utils';
import { ImageWithFallback } from '@/shared/ui';

const markerColors = {
  primary: 'bg-zinc-900 dark:bg-foreground',
  secondary: 'bg-[#71717a]',
  muted: 'bg-[#a1a1aa]',
};

interface CalendarCellProps extends Omit<ComponentProps<'button'>, 'children' | 'type'> {
  day: number;
  variant?: 'default' | 'photo' | 'today';
  photoSrc?: string;
  markers?: readonly (keyof typeof markerColors)[];
}

export function CalendarCell({
  day,
  photoSrc,
  variant = photoSrc ? 'photo' : 'default',
  markers = [],
  className,
  ...props
}: CalendarCellProps) {
  const hasPhoto = variant !== 'default';
  const isToday = variant === 'today';

  return (
    <button
      aria-current={isToday ? 'date' : undefined}
      {...props}
      type="button"
      className={cn(
        'flex h-[66px] w-11 shrink-0 cursor-pointer flex-col items-center gap-1 rounded-lg bg-white py-0.5 text-zinc-900 outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 dark:bg-background dark:text-foreground',
        className,
      )}
    >
      <span
        className={cn(
          'relative grid h-[50px] w-[38px] shrink-0 place-items-center overflow-hidden rounded-lg text-sm leading-[17px]',
          hasPhoto && 'bg-[#52525b] font-bold text-white',
          isToday &&
            'outline-[2.2px] outline-offset-[-1.1px] outline-zinc-900 dark:outline-foreground',
        )}
      >
        {hasPhoto && (
          <ImageWithFallback
            src={photoSrc}
            alt=""
            className="absolute inset-0 size-full object-cover brightness-60"
            fallback={
              <span
                aria-hidden="true"
                className="absolute inset-0 grid place-items-center [&>img]:col-start-1 [&>img]:row-start-1"
              >
                <img src={placeholderDown} alt="" />
                <img src={placeholderUp} alt="" />
              </span>
            }
          />
        )}
        <span className="relative">{day}</span>
      </span>
      {markers.length > 0 && (
        <span aria-hidden="true" className={cn('flex', hasPhoto ? 'gap-0.5' : 'gap-[5px]')}>
          {markers.slice(0, 3).map((marker, index) => (
            <span key={index} className={cn('size-[5px] rounded-full', markerColors[marker])} />
          ))}
        </span>
      )}
    </button>
  );
}
