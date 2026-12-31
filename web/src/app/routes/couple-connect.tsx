import { Link, Navigate, useSearchParams } from 'react-router';
import { ConnectCodeForm, InviteCodeDisplay, useCoupleLinkStore } from '@/features/couple-link';
import { PATHS } from '@/shared/constants';
import { Button, Header } from '@/shared/ui';

const MOCK_MY_CODE = '482913';

export default function CoupleConnectRoute() {
  const [searchParams] = useSearchParams();
  const { isConnected, setIsConnected } = useCoupleLinkStore();

  if (isConnected) return <Navigate to={PATHS.home} replace />;

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <Header />
      <main className="flex flex-1 flex-col px-6 pt-[35px] pb-9">
        <h1 className="text-[28px] leading-[33px] font-semibold break-keep text-black">
          연인을 초대해 주세요
        </h1>
        <InviteCodeDisplay className="mt-8" code={MOCK_MY_CODE} />
        <div className="mt-6 grid gap-6 border-b-2 border-input pb-8">
          {/* 카카오톡 공유는 네이티브 연동 때 연결합니다. */}
          <Button size="cta">카카오톡으로 초대하기</Button>
          <Button
            size="cta"
            variant="outline"
            onClick={() => void navigator.clipboard?.writeText(MOCK_MY_CODE).catch(() => undefined)}
          >
            코드 복사
          </Button>
        </div>
        <div className="mt-12 border-b-2 border-input pb-12">
          <ConnectCodeForm mock={searchParams.get('mock')} onConnect={() => setIsConnected(true)} />
        </div>
        <Button asChild size="cta" variant="tertiary" className="mt-[23px]">
          <Link to={PATHS.homeBeforeLink} replace>
            홈으로 가기
          </Link>
        </Button>
      </main>
    </div>
  );
}
