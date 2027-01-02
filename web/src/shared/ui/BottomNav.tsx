import type { ReactNode } from 'react';
import { Camera } from 'lucide-react';
import { Link } from 'react-router';
import { cn } from '@/shared/lib/utils';
import { Button } from './button';

export type BottomNavTab = 'question' | 'schedule' | 'record' | 'album' | 'my';

interface BottomNavProps {
  activeTab: BottomNavTab;
  paths: Record<BottomNavTab, string>;
  /** 흐리게 보이고 눌러도 이동하지 않는 탭 */
  disabledTabs?: readonly BottomNavTab[];
  camera?: { onClick?: () => void };
  className?: string;
}

interface BottomNavItem {
  tab: BottomNavTab;
  label: string;
  icon: ReactNode;
  activeIcon: ReactNode;
}

const HEART_PATH =
  'M12 20.5C10.5 19.5 2.5 14 2.5 8.5 2.5 6 4.5 3 7.75 3 9 3 11 3.6 12 5.65 13 3.6 15 3 16.25 3 19.5 3 21.5 6 21.5 8.5 21.5 14 13.5 19.5 12 20.5Z';

const BOTTOM_NAV_ITEMS: BottomNavItem[] = [
  {
    tab: 'question',
    label: '질문',
    icon: (
      <>
        <circle cx="12" cy="12" r="10" />
        <g fill="currentColor" stroke="none">
          <circle cx="9" cy="10" r="1.4" />
          <circle cx="15" cy="11" r="1.4" />
          <circle cx="12" cy="15" r="1.4" />
        </g>
      </>
    ),
    activeIcon: (
      <>
        <circle cx="12" cy="12" r="10" fill="currentColor" stroke="none" />
        <g className="fill-background" stroke="none">
          <circle cx="9" cy="10" r="1.5" />
          <circle cx="15" cy="13" r="1.5" />
          <circle cx="11" cy="16" r="1.5" />
        </g>
      </>
    ),
  },
  {
    tab: 'schedule',
    label: '일정',
    icon: (
      <>
        <rect x="2" y="2" width="20" height="19" rx="4" />
        <path d="M2 9h20" strokeWidth="1.6" />
      </>
    ),
    activeIcon: (
      <>
        <rect x="2" y="2" width="20" height="19" rx="4" fill="currentColor" stroke="none" />
        <path className="stroke-background" d="M2 9h20" strokeWidth="1.6" />
      </>
    ),
  },
  {
    tab: 'record',
    label: '기록',
    icon: (
      <>
        <rect x="2" y="4" width="20" height="16" rx="3.5" />
        <circle cx="12" cy="12" r="3.8" strokeWidth="1.6" />
      </>
    ),
    activeIcon: (
      <>
        <rect x="2" y="4" width="20" height="16" rx="3.5" fill="currentColor" stroke="none" />
        <circle className="stroke-background" cx="12" cy="12" r="4" />
      </>
    ),
  },
  {
    tab: 'album',
    label: '앨범',
    icon: (
      <>
        <rect x="2" y="3" width="20" height="18" rx="3.5" />
        <circle cx="16.5" cy="8" r="1.3" fill="currentColor" stroke="none" />
        <path d="m4 18 5-6 4 4 3-3 4 5" strokeWidth="1.5" />
      </>
    ),
    activeIcon: (
      <>
        <rect x="2" y="3" width="20" height="18" rx="3.5" fill="currentColor" stroke="none" />
        <circle className="fill-background" cx="16.5" cy="8" r="1.4" stroke="none" />
        <path className="stroke-background" d="m4.5 18 4.5-5.5 4 4 3-3 3.5 4.5" strokeWidth="1.6" />
      </>
    ),
  },
  {
    tab: 'my',
    label: '마이',
    icon: <path d={HEART_PATH} />,
    activeIcon: <path d={HEART_PATH} fill="currentColor" stroke="none" />,
  },
];

export function BottomNav({
  activeTab,
  paths,
  disabledTabs = [],
  camera,
  className,
}: BottomNavProps) {
  return (
    <nav
      aria-label="주요 메뉴"
      className={cn('flex h-16 w-full border-t bg-background', className)}
    >
      {BOTTOM_NAV_ITEMS.map(({ tab, label, icon, activeIcon }) => {
        const isActive = tab === activeTab;
        const isDisabled = disabledTabs.includes(tab);

        if (tab === 'record' && camera) {
          return (
            <div key={tab} className="flex flex-1 justify-center pt-[7px]">
              <Button
                type="button"
                size="icon"
                aria-label="카메라"
                aria-disabled={isDisabled || !camera.onClick || undefined}
                className="size-12 rounded-full disabled:text-primary-foreground"
                disabled={isDisabled}
                onClick={camera.onClick}
              >
                <Camera aria-hidden="true" className="size-5" />
              </Button>
            </div>
          );
        }

        return (
          <Link
            key={tab}
            to={paths[tab]}
            aria-current={isActive ? 'page' : undefined}
            aria-disabled={isDisabled || undefined}
            tabIndex={isDisabled ? -1 : undefined}
            onClick={isDisabled ? (event) => event.preventDefault() : undefined}
            className={cn(
              'flex flex-1 flex-col items-center gap-[3px] pt-[11px] text-[11px] leading-[13px] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset',
              isActive ? 'font-bold text-foreground' : 'text-faint-foreground',
              isDisabled && 'cursor-default text-input',
            )}
          >
            <svg
              aria-hidden="true"
              className="size-6"
              fill="none"
              stroke="currentColor"
              strokeLinejoin="round"
              strokeWidth="1.8"
              viewBox="0 0 24 24"
            >
              {isActive ? activeIcon : icon}
            </svg>
            {camera && tab === 'question' ? '홈' : label}
          </Link>
        );
      })}
    </nav>
  );
}
