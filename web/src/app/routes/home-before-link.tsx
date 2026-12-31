import { Link } from 'react-router';
import { getHomeMock, HomeCoupleHeading } from '@/features/home';
import { PATHS } from '@/shared/constants';
import { BottomNav, Button, Header, HeaderButton } from '@/shared/ui';

export default function HomeBeforeLinkRoute() {
  const { myName } = getHomeMock(null);

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <Header>
        {/* 연결 전에는 연인 소식이 없어서, API 연동 전까지 빈 목록을 엽니다. */}
        <HeaderButton asChild>
          <Link to={`${PATHS.notifications}?mock=empty`} state={{ homePath: PATHS.homeBeforeLink }}>
            알림
          </Link>
        </HeaderButton>
      </Header>
      <main className="flex flex-1 flex-col">
        <HomeCoupleHeading myName={myName} />
        <Button
          asChild
          size="cta-sm"
          variant="outline"
          className="mx-auto mt-auto mb-10 border font-noto"
        >
          <Link to={PATHS.coupleConnect}>연인을 초대해 보세요</Link>
        </Button>
      </main>
      <BottomNav
        className="sticky bottom-0"
        activeTab="question"
        disabledTabs={['record']}
        paths={{
          question: PATHS.homeBeforeLink,
          schedule: PATHS.schedule,
          record: PATHS.record,
          album: PATHS.album,
          my: PATHS.my,
        }}
      />
    </div>
  );
}
