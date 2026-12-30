const MINUTE_IN_MS = 60 * 1000;
const HOUR_IN_MS = 60 * MINUTE_IN_MS;

function isSameDay(a: Date, b: Date) {
  return a.toDateString() === b.toDateString();
}

/** 방금 → 5분 전 → 1시간 전 → 어제 → 12.20 순서로 표시합니다. */
export function formatNotificationTime(createdAt: string, now: Date) {
  const date = new Date(createdAt);
  const elapsed = now.getTime() - date.getTime();

  if (elapsed < MINUTE_IN_MS) return '방금';
  if (elapsed < HOUR_IN_MS) return `${Math.floor(elapsed / MINUTE_IN_MS)}분 전`;
  if (isSameDay(date, now)) return `${Math.floor(elapsed / HOUR_IN_MS)}시간 전`;

  const yesterday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
  if (isSameDay(date, yesterday)) return '어제';

  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${month}.${day}`;
}
