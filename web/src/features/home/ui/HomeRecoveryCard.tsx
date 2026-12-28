import { Link } from 'react-router';

interface HomeRecoveryCardProps {
  to: string;
}

export function HomeRecoveryCard({ to }: HomeRecoveryCardProps) {
  return (
    <Link
      to={to}
      className="flex min-h-[66px] w-full flex-col items-center rounded-md border border-input bg-card px-3 pt-[9px] pb-2 text-center font-noto break-keep outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <span className="text-sm leading-5 font-bold text-card-foreground">커플 복구를 해주세요</span>
      <span className="mt-1.5 text-[11px] leading-4 text-muted-foreground">
        30일 안에 복구하지 않으면 기록과 계정이 자동으로 삭제돼요
      </span>
    </Link>
  );
}
