import type { NotificationItem } from '../model/types';
import { NotificationRow } from './NotificationRow';

interface NotificationListProps {
  notifications: readonly NotificationItem[];
  now: Date;
  albumSearch?: string;
}

export function NotificationList({ notifications, now, albumSearch }: NotificationListProps) {
  if (notifications.length === 0) {
    return (
      <p className="flex flex-1 items-center justify-center px-6 pb-[62px] text-center font-noto text-sm leading-5 break-keep text-muted-foreground">
        최근 30일 동안 새로운 소식이 없어요
      </p>
    );
  }

  return (
    <ul className="px-6 pt-3 pb-6">
      {notifications.map((notification) => (
        <NotificationRow
          key={notification.id}
          notification={notification}
          now={now}
          albumSearch={albumSearch}
        />
      ))}
    </ul>
  );
}
