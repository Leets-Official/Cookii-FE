import { cn } from '@/shared/lib/utils';

interface InviteCodeDisplayProps {
  code: string;
  label?: string;
  className?: string;
}

const INVITE_CODE_LENGTH = 6;

export function InviteCodeDisplay({
  code,
  label = '내 초대 코드',
  className,
}: InviteCodeDisplayProps) {
  const digits = Array.from({ length: INVITE_CODE_LENGTH }, (_, index) => code[index] ?? '');

  return (
    <div className={cn('grid min-w-0 gap-1.5', className)}>
      <p className="text-[13px] leading-[17px] font-bold text-[#52525b] dark:text-muted-foreground">
        {label}
      </p>
      <p className="sr-only">{digits.join(' ')}</p>
      <div aria-hidden="true" className="grid grid-cols-6 gap-2 select-all">
        {digits.map((digit, index) => (
          <span
            key={index}
            className="grid min-h-[52px] place-items-center rounded-lg border-[1.5px] border-zinc-300 bg-background text-xl leading-none font-bold text-zinc-900 tabular-nums dark:border-input dark:text-foreground"
          >
            {digit}
          </span>
        ))}
      </div>
    </div>
  );
}
