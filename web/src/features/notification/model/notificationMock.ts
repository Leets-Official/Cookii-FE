import { toDateString } from '@/shared/lib';
import type { NotificationItem } from './types';

const HOUR_IN_MS = 60 * 60 * 1000;
const DAY_IN_MS = 24 * HOUR_IN_MS;

/** API 연동 전까지 쓰는 임시 데이터입니다. `/notifications?mock=empty`로 빈 상태를 확인합니다. */
export function getNotificationMock(name: string | null, now: Date): NotificationItem[] {
  if (name === 'empty') return [];

  const ago = (ms: number) => new Date(now.getTime() - ms).toISOString();

  return [
    {
      id: '8',
      type: 'cookie',
      message: '연인님이 쿠키를 던졌어요! 얼른 같이 구워요',
      createdAt: ago(0),
    },
    {
      id: '7',
      type: 'question',
      message: '오늘의 질문이 열렸어요',
      createdAt: ago(HOUR_IN_MS),
      questionId: '1',
    },
    {
      id: '6',
      type: 'question',
      message: '내가 질문에 답했어요',
      createdAt: ago(HOUR_IN_MS),
      questionId: '1',
    },
    {
      id: '5',
      type: 'record',
      message: '연인님이 새로운 순간을 남겼어요',
      createdAt: ago(DAY_IN_MS),
      date: toDateString(new Date(now.getTime() - DAY_IN_MS)),
    },
    {
      id: '4',
      type: 'comment',
      message: '연인님이 기록에 한마디를 남겼어요',
      createdAt: ago(DAY_IN_MS),
      recordId: '1',
    },
    {
      id: '3',
      type: 'schedule',
      message: '연인님이 크리스마스 데이트를 등록했어요',
      createdAt: ago(3 * DAY_IN_MS),
      scheduleId: '1',
    },
    {
      id: '2',
      type: 'schedule-deleted',
      message: '내가 영화 보기를 삭제했어요',
      createdAt: ago(5 * DAY_IN_MS),
    },
    {
      id: '1',
      type: 'couple',
      message: '연인님과 연결됐어요',
      createdAt: ago(13 * DAY_IN_MS),
    },
  ];
}
