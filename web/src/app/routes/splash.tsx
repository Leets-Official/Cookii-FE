import { useSearchParams } from 'react-router';
import { getSessionMock, useSplashRedirect } from '@/features/session';
import { useSignupStore } from '@/features/signup';
import { Logo } from '@/shared/ui';

export default function SplashRoute() {
  const [searchParams] = useSearchParams();
  const signupStep = useSignupStore((state) => state.step);
  useSplashRedirect(getSessionMock(searchParams.get('mock'), signupStep));

  return (
    <main className="flex min-h-dvh items-center justify-center bg-white">
      <h1 className="flex">
        <Logo />
      </h1>
    </main>
  );
}
