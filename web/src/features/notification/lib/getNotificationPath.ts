import { PATHS } from '@/shared/constants';
import type { NotificationItem } from '../model/types';

/** 소식을 눌렀을 때 열 화면의 경로입니다. 지워진 일정은 이동할 곳이 없습니다. */
export function getNotificationPath(notification: NotificationItem, disconnectedSearch = '') {
  switch (notification.type) {
    case 'cookie':
      // 홈 API를 연결하면 홈에서 연결 상태와 연인이 먼저 구운 상태를 판단하므로 mock 값을 지웁니다.
      return `${PATHS.home}${disconnectedSearch || '?mock=partner-baked'}`;
    case 'question':
      return PATHS.questionDetail(notification.questionId);
    case 'record':
      return `${PATHS.albumDay(notification.date)}${disconnectedSearch}`;
    case 'comment':
      return `${PATHS.recordDetail(notification.recordId)}${disconnectedSearch}`;
    case 'schedule':
      return PATHS.scheduleDetail(notification.scheduleId);
    case 'couple':
      return PATHS.coupleInfo;
    case 'schedule-deleted':
      return undefined;
  }
}
