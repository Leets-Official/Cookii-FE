import { cn } from '@/shared/lib/utils';

interface HomeCoupleStatusProps {
  myName: string;
  partnerName?: string;
  daysTogether?: number;
  className?: string;
}

export function HomeCoupleStatus({
  myName,
  partnerName = '초대 전',
  daysTogether,
  className,
}: HomeCoupleStatusProps) {
  return (
    <section
      className={cn(
        'flex min-h-21 w-full flex-col items-center justify-center gap-[3px] rounded-[12px] border bg-card px-4 py-3 text-center text-card-foreground',
        className,
      )}
    >
      <p className="text-sm leading-[19px] font-bold text-subtle-foreground">
        {myName} ♥ {partnerName}
      </p>
      {daysTogether !== undefined && (
        <p className="text-[22px] leading-7 font-bold">만난 지 {daysTogether}일</p>
      )}
    </section>
  );
}
