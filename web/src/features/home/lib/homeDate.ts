const DAY_IN_MS = 24 * 60 * 60 * 1000;
const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];

// new Date('YYYY-MM-DD')는 UTC 자정이라 시간대에 따라 하루가 밀려서, 날짜끼리만 비교합니다.
function toDayNumber(date: string) {
  const [year, month, day] = date.split('-').map(Number);
  return Date.UTC(year, month - 1, day) / DAY_IN_MS;
}

export function toDateString(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

/** 만난 날을 1일로 셉니다. */
export function getDaysTogether(startedOn: string, today: string) {
  return toDayNumber(today) - toDayNumber(startedOn) + 1;
}

export function getDDayLabel(date: string, today: string) {
  const daysLeft = toDayNumber(date) - toDayNumber(today);
  if (daysLeft === 0) return 'D-DAY';
  return daysLeft > 0 ? `D-${daysLeft}` : `D+${-daysLeft}`;
}

/** 2026-12-25 → 12.25 (금) */
export function formatScheduleDate(date: string) {
  const [, month, day] = date.split('-');
  const weekday = WEEKDAYS[new Date(toDayNumber(date) * DAY_IN_MS).getUTCDay()];
  return `${month}.${day} (${weekday})`;
}
