const DATE_FORMAT = new Intl.DateTimeFormat('ko-KR', {
  month: 'long',
  day: 'numeric',
  weekday: 'long',
  timeZone: 'UTC',
});

export function formatAlbumDate(date: string) {
  return DATE_FORMAT.format(new Date(`${date}T00:00:00Z`));
}
