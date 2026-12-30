/** 현지 시간 기준 날짜를 YYYY-MM-DD로 바꿉니다. toISOString은 UTC 기준이라 하루가 밀릴 수 있습니다. */
export function toDateString(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}
