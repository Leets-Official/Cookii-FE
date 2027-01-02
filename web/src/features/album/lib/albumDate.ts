import { isValidCalendarDate } from '@/shared/lib/isValidCalendarDate';

const DATE_FORMAT = new Intl.DateTimeFormat('ko-KR', {
  month: 'long',
  day: 'numeric',
  weekday: 'long',
  timeZone: 'UTC',
});

export function isAlbumDate(date: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;

  const [year = 0, month = 0, day = 0] = date.split('-').map(Number);
  return isValidCalendarDate(year, month, day);
}

export function formatAlbumDate(date: string) {
  return DATE_FORMAT.format(new Date(`${date}T00:00:00Z`));
}
