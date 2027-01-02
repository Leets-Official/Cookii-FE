import { useRef } from 'react';
import { RequestError } from './requestError';

/**
 * API 연동 전까지 `?mock=offline`, `?mock=server-error`로 요청 실패를 확인합니다.
 * '다시 시도'까지 확인할 수 있도록 첫 요청만 실패합니다.
 */
export function useMockRequest(name: string | null) {
  const hasFailed = useRef(false);

  return async function request() {
    await new Promise((resolve) => setTimeout(resolve, 300));
    if (hasFailed.current || (name !== 'offline' && name !== 'server-error')) return;
    hasFailed.current = true;
    throw new RequestError(name === 'offline' ? 'network' : 'server');
  };
}
