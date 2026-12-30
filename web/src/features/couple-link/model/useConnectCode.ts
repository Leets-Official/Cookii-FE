import { useMutation } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { useMockRequest } from '@/shared/lib';

const MAX_FAIL_COUNT = 5;
const LOCK_DURATION_MS = 10 * 60 * 1000;
const MOCK_PARTNER_CODE = '123456';

interface UseConnectCodeOptions {
  mock: string | null;
  onConnect: () => void;
}

/** 코드를 5번 틀리면 10분 동안 막습니다. API를 연동하면 틀린 횟수와 막힌 시간은 서버를 따릅니다. */
export function useConnectCode({ mock, onConnect }: UseConnectCodeOptions) {
  const initialFailCount = mock === 'locked' ? MAX_FAIL_COUNT : 0;
  const request = useMockRequest(mock);
  const [failCount, setFailCount] = useState(initialFailCount);
  const [hasError, setHasError] = useState(initialFailCount > 0);
  const isLocked = failCount >= MAX_FAIL_COUNT;

  useEffect(() => {
    if (!isLocked) return;
    const timer = setTimeout(() => {
      setFailCount(0);
      setHasError(false);
    }, LOCK_DURATION_MS);
    return () => clearTimeout(timer);
  }, [isLocked]);

  // 인터넷이나 서버 문제로 확인하지 못하면 onSuccess가 실행되지 않아 틀린 횟수에 세지 않습니다.
  const mutation = useMutation({
    networkMode: 'always',
    mutationFn: async (code: string) => {
      await request();
      return code === MOCK_PARTNER_CODE;
    },
    onSuccess: (isMatched) => {
      if (isMatched) {
        onConnect();
        return;
      }
      setFailCount((count) => count + 1);
      setHasError(true);
    },
  });

  function connect(code: string) {
    if (!isLocked && !mutation.isPending) mutation.mutate(code);
  }

  let errorMessage: string | undefined;
  if (isLocked) errorMessage = '여러 번 틀렸어요. 10분 뒤에 다시 시도해 주세요';
  else if (hasError) errorMessage = '코드를 다시 확인해 주세요';

  return {
    connect,
    errorMessage,
    isLocked,
    clearError: () => setHasError(false),
    requestError: mutation.error,
    closeRequestError: mutation.reset,
    retry: () => mutation.variables !== undefined && mutation.mutate(mutation.variables),
  };
}
