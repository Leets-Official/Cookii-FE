import { Link } from 'react-router';
import { formatNotificationTime } from '../lib/formatNotificationTime';
import { getNotificationPath } from '../lib/getNotificationPath';
import type { NotificationItem } from '../model/types';

interface NotificationRowProps {
  notification: NotificationItem;
  now: Date;
  disconnectedSearch?: string;
}

export function NotificationRow({ notification, now, disconnectedSearch }: NotificationRowProps) {
  const path = getNotificationPath(notification, disconnectedSearch);

  const content = (
    <div className="min-w-0 pt-2.5 pb-[18px]">
      <p className="text-sm leading-5 break-keep wrap-anywhere text-foreground">
        {notification.message}
      </p>
      <time
        dateTime={notification.createdAt}
        className="mt-1.5 block text-xs leading-[17px] text-muted-foreground"
      >
        {formatNotificationTime(notification.createdAt, now)}
      </time>
    </div>
  );

  return (
    <li className="border-b font-noto">
      {path ? (
        <Link
          to={path}
          className="flex items-center justify-between gap-3 rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          {content}
          <span
            aria-hidden="true"
            className="shrink-0 pb-2 text-lg leading-[26px] text-faint-foreground"
          >
            ›
          </span>
        </Link>
      ) : (
        content
      )}
    </li>
  );
}
