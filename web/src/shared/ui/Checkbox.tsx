import { useId, type ComponentProps, type ReactNode } from 'react';
import { Checkbox as CheckboxPrimitive } from 'radix-ui';
import check from '@/shared/assets/ui/checkbox_check.svg';
import { cn } from '@/shared/lib/utils';

interface CheckboxProps extends Omit<
  ComponentProps<typeof CheckboxPrimitive.Root>,
  'asChild' | 'children'
> {
  label: ReactNode;
}

export function Checkbox({ id, className, label, ...props }: CheckboxProps) {
  const generatedId = useId();
  const checkboxId = id ?? generatedId;

  return (
    <div className={cn('flex min-w-0 items-center gap-2.5', className)}>
      <CheckboxPrimitive.Root
        {...props}
        id={checkboxId}
        className={cn(
          'group peer grid size-5 shrink-0 cursor-pointer place-items-center rounded-[5px] border-[1.5px] border-[#a1a1aa] bg-background outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50',
          'data-[state=checked]:border-zinc-900 data-[state=checked]:bg-zinc-900 data-[state=indeterminate]:border-zinc-900 data-[state=indeterminate]:bg-zinc-900 dark:data-[state=checked]:border-primary dark:data-[state=checked]:bg-primary dark:data-[state=indeterminate]:border-primary dark:data-[state=indeterminate]:bg-primary',
        )}
      >
        <CheckboxPrimitive.Indicator>
          <img
            src={check}
            alt=""
            width="12"
            height="9"
            className="group-data-[state=indeterminate]:hidden dark:invert"
          />
          <span className="hidden h-0.5 w-2.5 bg-primary-foreground group-data-[state=indeterminate]:block" />
        </CheckboxPrimitive.Indicator>
      </CheckboxPrimitive.Root>
      <label
        htmlFor={checkboxId}
        className="min-w-0 cursor-pointer text-start text-[13px] leading-[17px] wrap-break-word break-keep text-[#52525b] peer-disabled:cursor-not-allowed peer-disabled:opacity-50 peer-data-[state=checked]:text-zinc-900 dark:text-muted-foreground dark:peer-data-[state=checked]:text-foreground"
      >
        {label}
      </label>
    </div>
  );
}
