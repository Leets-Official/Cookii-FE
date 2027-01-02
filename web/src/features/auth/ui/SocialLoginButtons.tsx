import type { ReactNode } from 'react';
import { cn } from '@/shared/lib/utils';
import type { LoginProvider } from '../model/types';

interface SocialLoginButtonsProps {
  lastProvider: LoginProvider | null;
  onLogin: (provider: LoginProvider) => void;
}

interface SocialLoginItem {
  provider: LoginProvider;
  label: string;
  className: string;
  icon: ReactNode;
}

const SOCIAL_LOGIN_ITEMS: SocialLoginItem[] = [
  {
    provider: 'kakao',
    label: '카카오로 시작하기',
    className: 'border-input bg-border text-foreground',
    icon: (
      <path
        d="M12 4.5c-4.7 0-8.5 2.9-8.5 6.6 0 2.3 1.5 4.3 3.8 5.5l-.8 3.4 3.9-2.5c.5.1 1.1.1 1.6.1 4.7 0 8.5-2.9 8.5-6.5S16.7 4.5 12 4.5Z"
        fill="currentColor"
      />
    ),
  },
  {
    provider: 'google',
    label: 'Google로 계속하기',
    className: 'border-input bg-background text-foreground',
    icon: <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="2" />,
  },
  {
    provider: 'apple',
    label: 'Apple로 계속하기',
    className: 'border-primary bg-primary text-primary-foreground',
    icon: (
      <path
        d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"
        fill="currentColor"
        transform="translate(3.6 3.6) scale(.7)"
      />
    ),
  },
];

export function SocialLoginButtons({ lastProvider, onLogin }: SocialLoginButtonsProps) {
  return (
    <div className="grid gap-[15px]">
      {SOCIAL_LOGIN_ITEMS.map(({ provider, label, className, icon }) => (
        <button
          key={provider}
          type="button"
          onClick={() => onLogin(provider)}
          className={cn(
            'relative flex h-[49px] w-full items-center justify-center rounded-[12px] border px-14 text-sm leading-[17px] font-bold outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
            className,
          )}
        >
          <svg
            aria-hidden="true"
            className="absolute left-5 size-6"
            fill="none"
            viewBox="0 0 24 24"
          >
            {icon}
          </svg>
          {label}
          {provider === lastProvider && (
            <span className="absolute -top-[15px] right-2 flex h-6 items-center rounded-full bg-primary px-[11.5px] pb-px font-noto text-[11px] leading-none text-primary-foreground">
              최근 로그인
            </span>
          )}
        </button>
      ))}
    </div>
  );
}
