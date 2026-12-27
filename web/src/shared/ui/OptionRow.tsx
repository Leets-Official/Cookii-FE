import type { ComponentProps, MouseEvent } from 'react';
import { Slot } from 'radix-ui';
import { cn } from '@/shared/lib/utils';

interface OptionRowProps extends ComponentProps<'button'> {
  asChild?: boolean;
}

function blockClick(event: MouseEvent) {
  event.preventDefault();
  event.stopPropagation();
}

export function OptionRow({
  asChild = false,
  className,
  children,
  disabled,
  type,
  ...props
}: OptionRowProps) {
  const Comp = asChild ? Slot.Root : 'button';

  return (
    <Comp
      type={asChild ? type : (type ?? 'button')}
      className={cn(
        'flex w-full items-center justify-between gap-3 rounded-[12.5px] border bg-background text-left text-sm text-foreground transition-colors outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 min-h-13.5 px-[17px] pt-2 pb-2.5',
        className,
      )}
      {...props}
      // 링크에는 disabled가 없어서 클릭과 키보드 이동을 직접 막습니다.
      {...(asChild && disabled
        ? { 'aria-disabled': true, tabIndex: -1, onClickCapture: blockClick }
        : { disabled })}
    >
      <Slot.Slottable>{children}</Slot.Slottable>
      <span aria-hidden="true" className="shrink-0 leading-none text-lg text-muted-foreground">
        ›
      </span>
    </Comp>
  );
}
