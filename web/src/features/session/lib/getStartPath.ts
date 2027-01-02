import { PATHS } from '@/shared/constants';
import type { SessionStatus } from '../model/types';

const START_PATHS: Record<SessionStatus, string> = {
  connected: PATHS.home,
  'not-connected': PATHS.homeBeforeLink,
  // 홈 API를 연결하면 홈에서 연결 끊김을 판단하므로 mock 값을 지웁니다.
  disconnected: `${PATHS.home}?mock=disconnected`,
  'signed-out': PATHS.login,
  // 가입하다가 나갔으면 멈춘 단계부터 이어서 합니다.
  'signup-profile': PATHS.signupProfile,
  'signup-couple-date': PATHS.signupCoupleDate,
};

/** 앱을 켰을 때 스플래시 다음에 열 화면의 경로를 정합니다. */
export function getStartPath(status: SessionStatus) {
  return START_PATHS[status];
}
