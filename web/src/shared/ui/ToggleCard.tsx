import { useId } from 'react';
import { cn } from '@/shared/lib/utils';
import { Switch, type SwitchProps } from './Switch';

interface ToggleCardProps extends SwitchProps {
  title: string;
  description?: string;
}

export function ToggleCard({
  id,
  className,
  title,
  description,
  'aria-describedby': describedBy,
  ...switchProps
}: ToggleCardProps) {
  const generatedId = useId();
  const switchId = id ?? generatedId;
  const descriptionId = description ? `${switchId}-description` : undefined;

  return (
    <div
      className={cn(
        'flex min-h-[68px] items-center justify-between gap-4 rounded-[14px] border border-input bg-card px-[15px] py-3 font-[family-name:var(--font-noto,var(--font-sans))] text-card-foreground',
        className,
      )}
    >
      <div className="grid min-w-0 gap-1">
        <label
          htmlFor={switchId}
          className="cursor-pointer text-sm leading-5 font-bold wrap-break-word"
        >
          {title}
        </label>
        {description && (
          <p
            id={descriptionId}
            className="text-[11px] leading-4 wrap-break-word text-muted-foreground"
          >
            {description}
          </p>
        )}
      </div>
      <Switch
        {...switchProps}
        id={switchId}
        aria-describedby={[describedBy, descriptionId].filter(Boolean).join(' ') || undefined}
      />
    </div>
  );
}
