import type { LoginProvider } from './types';

const STORAGE_KEY = 'cookii:last-login-provider';

/** 이 휴대폰에서 마지막으로 쓴 로그인 방법입니다. */
export function getLastLoginProvider(): LoginProvider | null {
  try {
    const provider = localStorage.getItem(STORAGE_KEY);
    return provider === 'kakao' || provider === 'google' || provider === 'apple' ? provider : null;
  } catch {
    return null;
  }
}

export function saveLastLoginProvider(provider: LoginProvider) {
  try {
    localStorage.setItem(STORAGE_KEY, provider);
  } catch {
    // 저장소를 쓸 수 없으면 최근 로그인 표시만 생략합니다.
  }
}
