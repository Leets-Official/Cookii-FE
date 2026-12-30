import { useSearchParams } from 'react-router';
import { getSessionMock, useSplashRedirect } from '@/features/session';
import { Logo } from '@/shared/ui';

export default function SplashRoute() {
  const [searchParams] = useSearchParams();
  useSplashRedirect(getSessionMock(searchParams.get('mock')));

  return (
    <main className="flex min-h-dvh items-center justify-center bg-white">
      <h1 className="flex">
        <Logo />
      </h1>
    </main>
  );
}
