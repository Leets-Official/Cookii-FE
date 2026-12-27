import type { ComponentProps } from 'react';
import { Button } from '@/shared/ui/button';
import { cn } from '@/shared/lib/utils';

interface FabProps extends Omit<ComponentProps<'button'>, 'children'> {
  'aria-label': string;
}

export function Fab({ className, type = 'button', ...props }: FabProps) {
  return (
    <Button type={type} size="icon" className={cn('size-12 rounded-full', className)} {...props}>
      <svg
        aria-hidden="true"
        className="size-12"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="2.5"
        viewBox="0 0 48 48"
      >
        <path d="M24 16v16M16 24h16" />
      </svg>
    </Button>
  );
}
