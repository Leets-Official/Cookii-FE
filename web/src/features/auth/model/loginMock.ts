export type LoginResult = 'new' | 'not-connected' | 'connected';

/** API 연동 전까지 `/login?mock=이름`으로 로그인한 계정의 상태를 고릅니다. */
export function getLoginMock(name: string | null): LoginResult {
  return name === 'connected' || name === 'not-connected' ? name : 'new';
}
