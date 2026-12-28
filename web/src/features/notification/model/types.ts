interface NotificationBase {
  id: string;
  message: string;
  createdAt: string;
}

/** 소식 종류마다 이동에 필요한 값이 다릅니다. */
export type NotificationItem = NotificationBase &
  (
    | { type: 'cookie' }
    | { type: 'question'; questionId: string }
    | { type: 'record'; date: string }
    | { type: 'comment'; recordId: string }
    | { type: 'schedule'; scheduleId: string }
    | { type: 'schedule-deleted' }
    | { type: 'couple' }
  );
