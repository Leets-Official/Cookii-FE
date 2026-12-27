import { cn } from '@/shared/lib/utils';

interface LogoProps {
  className?: string;
}

export function Logo({ className }: LogoProps) {
  return (
    <span className={cn('inline-block text-4xl leading-[43px] font-bold text-black', className)}>
      Cookii
    </span>
  );
}
