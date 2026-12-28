import { toDateString } from '../lib/homeDate';
import type { HomeData } from './types';

export type HomeMockName =
  'default' | 'partner-baked' | 'no-schedule' | 'new-notification' | 'disconnected';

function daysFromToday(days: number) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return toDateString(date);
}

/** API 연동 전까지 쓰는 임시 데이터입니다. */
export function getHomeMock(name: string | null): HomeData {
  const base: HomeData = {
    myName: '사이',
    partnerName: '연인',
    startedOn: daysFromToday(-649),
    nextSchedule: { id: '1', title: '크리스마스 데이트', date: daysFromToday(2) },
    hasPartnerBaked: false,
    hasNewNotification: false,
  };

  switch (name as HomeMockName | null) {
    case 'partner-baked':
      return { ...base, hasPartnerBaked: true };
    case 'no-schedule':
      return { ...base, nextSchedule: undefined };
    case 'new-notification':
      return { ...base, hasNewNotification: true };
    case 'disconnected':
      return { ...base, disconnectedOn: daysFromToday(0) };
    default:
      return base;
  }
}
