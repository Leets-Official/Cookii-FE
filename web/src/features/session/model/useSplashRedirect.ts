import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { getStartPath } from '../lib/getStartPath';
import type { SessionStatus } from './types';

const SPLASH_DURATION_MS = 1500;

/** 스플래시를 잠시 보여준 뒤 이동합니다. 뒤로 가기로 스플래시에 돌아오지 않습니다. */
export function useSplashRedirect(status: SessionStatus) {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      void navigate(getStartPath(status), { replace: true });
    }, SPLASH_DURATION_MS);

    return () => clearTimeout(timer);
  }, [navigate, status]);
}
