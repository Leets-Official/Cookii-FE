import type { SessionStatus } from './types';

/** API 연결 전까지 `/splash?mock=이름`으로 앱을 다시 켠 상태를 확인합니다. */
export function getSessionMock(name: string | null): SessionStatus {
  switch (name) {
    case 'not-connected':
    case 'disconnected':
    case 'signed-out':
      return name;
    default:
      return 'connected';
  }
}
