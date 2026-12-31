import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import {
  getLastLoginProvider,
  getLoginMock,
  saveLastLoginProvider,
  SocialLoginButtons,
  type LoginProvider,
} from '@/features/auth';
import { useCoupleLinkStore } from '@/features/couple-link';
import { useSignupStore } from '@/features/signup';
import { PATHS } from '@/shared/constants';
import { useMockRequest } from '@/shared/lib';
import { Logo, RequestErrorModal } from '@/shared/ui';

export default function LoginRoute() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [lastProvider] = useState(getLastLoginProvider);
  const mock = searchParams.get('mock');

  const request = useMockRequest(mock);

  const login = useMutation({
    // 기본값은 인터넷이 끊기면 요청을 미루기만 해서, 바로 실패하도록 바꿉니다.
    networkMode: 'always',
    mutationFn: async (provider: LoginProvider) => {
      await request();
      return { provider, result: getLoginMock(mock) };
    },
    onSuccess: ({ provider, result }) => {
      saveLastLoginProvider(provider);
      useCoupleLinkStore.getState().setIsConnected(result === 'connected');

      if (result === 'connected') {
        void navigate(PATHS.home, { replace: true });
        return;
      }
      if (result === 'not-connected') {
        void navigate(PATHS.homeBeforeLink, { replace: true });
        return;
      }

      useSignupStore.getState().start(provider);
      const { step } = useSignupStore.getState();
      void navigate(step === 'profile' ? PATHS.signupProfile : PATHS.signupCoupleDate, {
        replace: true,
      });
    },
  });

  function handleLogin(provider: LoginProvider) {
    if (!login.isPending) login.mutate(provider);
  }

  return (
    <main className="flex min-h-dvh flex-col bg-background px-6 pt-[185px] pb-8">
      <h1 className="flex justify-center">
        <Logo />
      </h1>
      <p className="mt-5 text-center text-base leading-6 font-semibold break-keep text-black">
        함께한 순간을 남기고, 다시 꺼내 보는
        <br />
        우리 둘만의 기록
      </p>
      <div className="flex h-[119px] items-end justify-center pb-8">
        {mock === 'logged-out' && (
          <p
            role="alert"
            className="text-center font-noto text-[13px] leading-4 break-keep text-[#dc2626]"
          >
            다른 기기에서 로그인되어 로그아웃됐어요
          </p>
        )}
      </div>
      <SocialLoginButtons lastProvider={lastProvider} onLogin={handleLogin} />
      <RequestErrorModal
        error={login.error}
        onClose={login.reset}
        onRetry={() => login.variables && login.mutate(login.variables)}
      />
    </main>
  );
}
