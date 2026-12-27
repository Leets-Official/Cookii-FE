import type { ReactNode } from 'react';
import { cn } from '@/shared/lib/utils';

interface OnboardingPlaceholderProps {
  children?: ReactNode;
  label?: string;
  stepCount?: number;
  currentStep?: number;
  className?: string;
}

export function OnboardingPlaceholder({
  children,
  label = '(앱 설명)',
  stepCount = 3,
  currentStep = 1,
  className,
}: OnboardingPlaceholderProps) {
  return (
    <div className={cn('flex w-full flex-col items-center gap-5', className)}>
      <div className="relative flex h-85 w-full items-center justify-center rounded-[12px] bg-card">
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 size-full overflow-visible text-input"
          fill="none"
        >
          <rect width="100%" height="100%" rx="12" stroke="currentColor" strokeWidth="1.5" />
        </svg>
        {children ?? (
          <>
            <svg
              aria-hidden="true"
              className="absolute inset-3 size-[calc(100%-1.5rem)] text-border"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <line x2="100%" y2="100%" />
              <line x1="100%" x2="0" y2="100%" />
            </svg>
            <p className="relative flex h-9 min-w-25 items-center justify-center bg-card px-2 pb-0.5 text-sm text-muted-foreground">
              {label}
            </p>
          </>
        )}
      </div>
      <div
        role="img"
        aria-label={`${stepCount}단계 중 ${currentStep}단계`}
        className="flex items-center gap-2"
      >
        {Array.from({ length: stepCount }, (_, index) => (
          <span
            key={index}
            className={cn(
              'size-2 rounded-full',
              index + 1 === currentStep ? 'bg-primary' : 'bg-input',
            )}
          />
        ))}
      </div>
    </div>
  );
}
