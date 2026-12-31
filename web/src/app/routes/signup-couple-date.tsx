import { useMutation } from '@tanstack/react-query';
import { useBlocker, useNavigate, useSearchParams } from 'react-router';
import { CoupleDateForm, useSignupStore } from '@/features/signup';
import { PATHS } from '@/shared/constants';
import { useMockRequest } from '@/shared/lib';
import { Header, RequestErrorModal } from '@/shared/ui';

export default function SignupCoupleDateRoute() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const request = useMockRequest(searchParams.get('mock'));
  const { update, complete } = useSignupStore();

  function handleBack() {
    update({ step: 'profile' });
    void navigate(PATHS.signupProfile, { replace: true });
  }

  const signup = useMutation({
    networkMode: 'always',
    mutationFn: request,
    onSuccess: async () => {
      complete();
      // 커플 연결에서 뒤로 가면 연결 전 홈이 열리도록 홈을 먼저 쌓습니다.
      await navigate(PATHS.homeBeforeLink, { replace: true });
      await navigate(PATHS.coupleConnect);
    },
  });

  // 요청 중에 나가면 가입이 끝난 뒤 화면이 다시 바뀌므로, 휴대폰의 뒤로 가기도 막습니다.
  useBlocker(({ historyAction }) => signup.isPending && historyAction === 'POP');

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <Header onBack={handleBack} isBackDisabled={signup.isPending} />
      <main className="flex flex-1 flex-col">
        <CoupleDateForm onNext={() => !signup.isPending && signup.mutate()} />
      </main>
      <RequestErrorModal
        error={signup.error}
        onClose={signup.reset}
        onRetry={() => signup.mutate()}
      />
    </div>
  );
}
