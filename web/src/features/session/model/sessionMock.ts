import type { SessionStatus } from './types';

/** API 연결 전까지 `/splash?mock=이름`으로 앱을 켠 상태를 확인합니다. */
export function getSessionMock(
  name: string | null,
  signupStep: 'profile' | 'couple-date' = 'profile',
): SessionStatus {
  switch (name) {
    case 'not-connected':
    case 'disconnected':
    case 'signed-out':
      return name;
    case 'signing-up':
      return `signup-${signupStep}`;
    default:
      return 'connected';
  }
}
