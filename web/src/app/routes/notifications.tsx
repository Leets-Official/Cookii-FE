import { useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router';
import { getNotificationMock, NotificationList } from '@/features/notification';
import { QuestionHeader } from '@/features/question';
import { getSessionMock } from '@/features/session';
import { PATHS } from '@/shared/constants';

interface NotificationsLocationState {
  homePath?: string;
}

export default function NotificationsRoute() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const [now] = useState(() => new Date());
  const mock = searchParams.get('mock');
  const disconnectedSearch =
    getSessionMock(mock) === 'disconnected' ? '?mock=disconnected' : undefined;

  // 홈을 거치지 않고 바로 들어오면 state가 없습니다.
  const state = location.state as NotificationsLocationState | null;
  const homePath = state?.homePath ?? PATHS.home;

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <QuestionHeader
        className="sticky top-0 z-10 font-noto"
        title="알림"
        onBack={() => void navigate(homePath, { replace: true })}
      />
      <main className="flex flex-1 flex-col">
        <NotificationList
          notifications={getNotificationMock(mock, now)}
          now={now}
          disconnectedSearch={disconnectedSearch}
        />
      </main>
    </div>
  );
}
