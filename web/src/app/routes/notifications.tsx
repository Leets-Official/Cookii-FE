import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import { getNotificationMock, NotificationList } from '@/features/notification';
import { QuestionHeader } from '@/features/question';
import { PATHS } from '@/shared/constants';

export default function NotificationsRoute() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [now] = useState(() => new Date());

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <QuestionHeader
        className="sticky top-0 z-10 font-noto"
        title="알림"
        onBack={() => void navigate(PATHS.home, { replace: true })}
      />
      <main className="flex flex-1 flex-col">
        <NotificationList
          notifications={getNotificationMock(searchParams.get('mock'), now)}
          now={now}
        />
      </main>
    </div>
  );
}
