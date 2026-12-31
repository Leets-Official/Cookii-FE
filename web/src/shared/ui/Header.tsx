import type { ComponentProps, ReactNode } from 'react';
import { Slot } from 'radix-ui';
import { cn } from '@/shared/lib/utils';

interface HeaderProps {
  onBack?: () => void;
  isBackDisabled?: boolean;
  children?: ReactNode;
  className?: string;
}

/**
 * Figma Headers_LoFi 사용 기준
 * - Header_Back: onBack
 * - Header_Back_Action: onBack + HeaderTextButton
 * - Header_Home_Action: HeaderButton 1개
 * - Header_Home_Connected: HeaderButton 2개
 */
export function Header({ onBack, isBackDisabled, children, className }: HeaderProps) {
  return (
    <header className={cn('flex h-14 w-full items-center border-b bg-background pt-px', className)}>
      {onBack && (
        <button
          type="button"
          aria-label="뒤로 가기"
          className="ml-3 flex size-11 items-center justify-center rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          disabled={isBackDisabled}
          onClick={onBack}
        >
          <svg
            aria-hidden="true"
            className="size-6"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path d="M18 12H7m6-6-6 6 6 6" />
          </svg>
        </button>
      )}
      {children && (
        <div className="ml-auto flex items-center gap-[7px] pr-[19.5px]">{children}</div>
      )}
    </header>
  );
}

export function HeaderTextButton({
  className,
  type = 'button',
  ...props
}: ComponentProps<'button'>) {
  return (
    <button
      type={type}
      className={cn(
        '-mr-[7.5px] h-11 rounded-md px-3 pb-px text-sm leading-[17px] text-subtle-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
        className,
      )}
      {...props}
    />
  );
}

interface HeaderButtonProps extends ComponentProps<'button'> {
  /** 화면을 이동할 때는 asChild로 Link를 감쌉니다. */
  asChild?: boolean;
}

export function HeaderButton({ asChild = false, className, type, ...props }: HeaderButtonProps) {
  const Comp = asChild ? Slot.Root : 'button';

  return (
    <Comp
      type={asChild ? undefined : (type ?? 'button')}
      className={cn(
        // 보이는 높이는 29px이지만 터치 영역은 45px로 넓힙니다.
        'relative flex h-[29px] min-w-[53px] items-center justify-center rounded-[6.5px] border border-input bg-muted px-3 pb-0.5 text-xs leading-[14px] font-bold text-zinc-800 outline-none after:absolute after:-inset-x-[3px] after:-inset-y-2 focus-visible:ring-3 focus-visible:ring-ring/50',
        className,
      )}
      {...props}
    />
  );
}
