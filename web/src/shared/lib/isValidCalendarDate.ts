const DAYS_PER_MONTH = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

export function getDaysInCalendarMonth(year: number, month: number): number {
  if (
    !Number.isSafeInteger(year) ||
    year < 1 ||
    !Number.isInteger(month) ||
    month < 1 ||
    month > 12
  ) {
    return 0;
  }

  const isLeapYear = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
  return month === 2 && isLeapYear ? 29 : DAYS_PER_MONTH[month - 1];
}

export function isValidCalendarDate(year: number, month: number, day: number): boolean {
  return Number.isInteger(day) && day >= 1 && day <= getDaysInCalendarMonth(year, month);
}
