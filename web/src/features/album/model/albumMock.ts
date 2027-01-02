import { toDateString } from '@/shared/lib';
import type { AlbumRecord } from './types';

export function getAlbumMock(now: Date): AlbumRecord[] {
  // 알림 목록의 기록 예시와 동일한 현지 날짜를 사용합니다.
  const latest = new Date(now.getTime() - 24 * 60 * 60 * 1000);
  function dateBeforeLatest(days: number) {
    const date = new Date(latest);
    date.setDate(date.getDate() - days);
    return toDateString(date);
  }

  const latestDate = dateBeforeLatest(0);
  const previousDate = dateBeforeLatest(1);
  const earlierDate = dateBeforeLatest(3);

  return [
    {
      id: '1',
      date: latestDate,
      time: '오후 3:12',
      place: '성수동',
      owner: 'me',
      kind: 'photo',
      partnerComment: '손 시린데 계속 웃었던 날',
    },
    {
      id: '2',
      date: latestDate,
      time: '오후 4:05',
      place: '성수동',
      owner: 'partner',
      kind: 'video',
      partnerComment: '코가 빨개진 사이',
    },
    {
      id: '3',
      date: latestDate,
      time: '오후 6:20',
      owner: 'me',
      kind: 'photo',
      usedInMemoryQuestion: true,
    },
    { id: '4', date: previousDate, time: '오후 4:25', owner: 'partner', kind: 'photo' },
    { id: '5', date: previousDate, time: '오후 6:20', owner: 'me', kind: 'photo' },
    { id: '6', date: previousDate, time: '오후 7:45', owner: 'partner', kind: 'photo' },
    { id: '7', date: earlierDate, time: '오후 3:12', owner: 'me', kind: 'photo' },
  ];
}
