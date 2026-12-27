import type { ComponentProps } from 'react';
import { RadioGroup } from 'radix-ui';
import { cn } from '@/shared/lib/utils';

interface SegmentedOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface SegmentedControlProps extends Omit<
  ComponentProps<typeof RadioGroup.Root>,
  'asChild' | 'children' | 'orientation'
> {
  options: readonly SegmentedOption[];
}

export function SegmentedControl({ className, options, ...props }: SegmentedControlProps) {
  return (
    <RadioGroup.Root
      {...props}
      orientation="horizontal"
      className={cn('flex w-full rounded-[10px] bg-muted p-1', className)}
    >
      {options.map(({ value, label, disabled }) => (
        <RadioGroup.Item
          key={value}
          value={value}
          disabled={disabled}
          className="min-h-8 min-w-0 flex-1 cursor-pointer rounded-lg px-2 py-1 text-[13px] leading-4 wrap-break-word text-muted-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=checked]:font-bold data-[state=checked]:text-primary-foreground"
        >
          {label}
        </RadioGroup.Item>
      ))}
    </RadioGroup.Root>
  );
}
