import { Link, useLocation, useSearchParams } from 'react-router';
import {
  getDaysTogether,
  getHomeMock,
  HomeCoupleHeading,
  HomeRecoveryCard,
  HomeUpcomingSchedule,
  useDisconnectNotice,
} from '@/features/home';
import { PATHS } from '@/shared/constants';
import { toDateString } from '@/shared/lib';
import { BottomNav, Button, ConfirmModal, Header, HeaderButton } from '@/shared/ui';

export default function HomeRoute() {
  const { search } = useLocation();
  const [searchParams] = useSearchParams();

  // API 연동 전까지 /?mock=partner-baked 처럼 상태를 골라 확인합니다.
  const home = getHomeMock(searchParams.get('mock'));
  const { isNoticeOpen, closeNotice } = useDisconnectNotice(home.disconnectedOn);
  const today = toDateString(new Date());
  const isDisconnected = !!home.disconnectedOn;

  // 연결이 끊긴 동안 새로 남기거나 바꾸는 기능은 모두 커플 연결로 보냅니다.
  const getEditPath = (path: string) => (isDisconnected ? PATHS.coupleLink : path);

  // 알림에서 돌아올 때 홈 상태를 유지합니다. 새 알림은 이미 확인했으므로 기본 홈으로 돌아옵니다.
  const homePath = home.hasNewNotification ? PATHS.home : `${PATHS.home}${search}`;

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <Header>
        <HeaderButton asChild>
          <Link to={PATHS.questions}>목록</Link>
        </HeaderButton>
        <HeaderButton asChild>
          <Link
            to={isDisconnected ? `${PATHS.notifications}${search}` : PATHS.notifications}
            state={{ homePath }}
          >
            알림
            {home.hasNewNotification && (
              <span className="absolute -top-[5px] -right-[4px] size-[9px] rounded-full bg-[#ef4444]">
                <span className="sr-only">새 알림 있음</span>
              </span>
            )}
          </Link>
        </HeaderButton>
      </Header>

      <main className="flex flex-1 flex-col">
        <HomeCoupleHeading
          myName={home.myName}
          partnerName={isDisconnected ? '나의 연인' : home.partnerName}
          daysTogether={getDaysTogether(home.startedOn, today)}
        />

        <div className="mx-auto mt-auto flex w-full max-w-[402px] flex-col items-center px-[30px] pt-10">
          {home.hasPartnerBaked && !isDisconnected && (
            <p className="mb-3 flex min-h-9 w-full max-w-66 items-center justify-center rounded-[18px] border border-input bg-card px-4 pt-0.5 pb-1.5 text-center font-noto text-[13px] leading-[19px] break-keep wrap-anywhere text-card-foreground">
              {home.partnerName}님이 같이 쿠키를 굽고 싶어 해요
            </p>
          )}
          <HomeUpcomingSchedule
            schedule={home.nextSchedule}
            today={today}
            detailPath={PATHS.scheduleDetail}
            newPath={getEditPath(PATHS.scheduleNew)}
          />
          {isDisconnected ? (
            <div className="w-full pt-2 pb-[22px]">
              <HomeRecoveryCard to={PATHS.coupleLink} />
            </div>
          ) : (
            // 쿠키 굽기 다음 화면(C1, C2)이 구현되면 onClick을 연결합니다.
            <Button
              size="cta-sm"
              variant="outline"
              className="mt-3 mb-10 rounded-md border font-noto"
            >
              쿠키 굽기
            </Button>
          )}
        </div>
      </main>

      <BottomNav
        className="sticky bottom-0"
        activeTab="question"
        // 커플 연결 화면(F5-3)이 구현되면 연결이 끊긴 동안 카메라 버튼을 그 화면으로 연결합니다.
        disabledTabs={isDisconnected ? ['record'] : []}
        camera={{}}
        paths={{
          question: `${PATHS.home}${search}`,
          schedule: PATHS.schedule,
          record: PATHS.record,
          album: `${PATHS.album}${search}`,
          my: PATHS.my,
        }}
      />

      <ConfirmModal
        open={isNoticeOpen}
        onOpenChange={(open) => !open && closeNotice()}
        title="커플 연결이 끊겼어요"
        description={'30일 안에 다시 연결하면\n기록을 되돌릴 수 있어요.'}
        onConfirm={closeNotice}
      />
    </div>
  );
}
