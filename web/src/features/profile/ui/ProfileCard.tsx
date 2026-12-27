import { cn } from '@/shared/lib/utils';

interface ProfileCardProps {
  myName: string;
  partnerName: string;
  daysTogether?: number;
  className?: string;
}

export function ProfileCard({ myName, partnerName, daysTogether, className }: ProfileCardProps) {
  return (
    <section
      className={cn(
        'flex min-h-20 w-full flex-col items-center justify-center gap-[5px] rounded-[12.5px] border border-input bg-card px-4 py-3 text-center font-noto text-card-foreground',
        className,
      )}
    >
      <p className="text-base leading-[23px] font-bold">
        {myName} ♥ {partnerName}
      </p>
      {daysTogether !== undefined && (
        <p className="text-xs text-muted-foreground">만난 지 {daysTogether}일</p>
      )}
    </section>
  );
}
