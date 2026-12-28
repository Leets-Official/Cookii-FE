import { cn } from '@/shared/lib/utils';

interface CookieStatusProps {
  isMyAnswered: boolean;
  isPartnerAnswered: boolean;
  className?: string;
}

function getStatusLabel(isMyAnswered: boolean, isPartnerAnswered: boolean) {
  if (isMyAnswered && isPartnerAnswered) return '둘 다 답변했어요';
  if (isMyAnswered) return '나만 답변했어요';
  if (isPartnerAnswered) return '연인만 답변했어요';
  return '아직 아무도 답변하지 않았어요';
}

export function CookieStatus({ isMyAnswered, isPartnerAnswered, className }: CookieStatusProps) {
  return (
    <svg
      role="img"
      aria-label={getStatusLabel(isMyAnswered, isPartnerAnswered)}
      className={cn('size-18', className)}
      viewBox="0 0 72 72"
    >
      <path
        d="M35 2a34 34 0 0 0 0 68Z"
        className={isMyAnswered ? 'fill-foreground' : 'fill-border'}
      />
      <g className={isMyAnswered ? 'fill-border' : 'fill-faint-foreground'}>
        <circle cx="22" cy="24" r="3" />
        <circle cx="18" cy="42" r="2.5" />
        <circle cx="26" cy="52" r="2.5" />
      </g>
      <path
        d="M37 2a34 34 0 0 1 0 68Z"
        className={isPartnerAnswered ? 'fill-foreground' : 'fill-border'}
      />
      <g className={isPartnerAnswered ? 'fill-border' : 'fill-faint-foreground'}>
        <circle cx="50" cy="24" r="3" />
        <circle cx="54" cy="40" r="2.5" />
        <circle cx="46" cy="52" r="2.5" />
      </g>
    </svg>
  );
}
