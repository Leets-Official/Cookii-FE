import { Link, useLocation } from 'react-router';
import { PATHS } from '@/shared/constants';
import { BottomNav, Button, MediaThumb } from '@/shared/ui';
import { formatAlbumDate } from '../lib/albumDate';
import { DAILY_RECORD_LIMIT, type AlbumRecord } from '../model/types';
import { useAlbumStore } from '../model/useAlbumStore';
import { DateGroupHeader } from './DateGroupHeader';

interface AlbumOverviewProps {
  connected: boolean;
  empty: boolean;
  readOnly: boolean;
}

function AlbumDateList({ records, search }: { records: AlbumRecord[]; search: string }) {
  const groups = new Map<string, AlbumRecord[]>();
  for (const record of records) {
    const group = groups.get(record.date);
    if (group) group.push(record);
    else groups.set(record.date, [record]);
  }

  return (
    <ul className="flex flex-col gap-5 px-6 pb-6">
      {[...groups].map(([date, items]) => (
        <li key={date}>
          <Link
            className="block rounded-lg outline-none focus-visible:ring-3"
            to={`${PATHS.albumDay(date)}${search}`}
            state={{ fromAlbum: true }}
          >
            <DateGroupHeader date={formatAlbumDate(date)} count={items.length} className="mb-2.5" />
            <div className="grid grid-cols-3 gap-2">
              {items.slice(0, DAILY_RECORD_LIMIT).map((record) => (
                <MediaThumb key={record.id} src={record.thumbnailUrl} className="w-full" />
              ))}
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function AlbumConnectionBackdrop() {
  return (
    <div aria-hidden="true" className="flex flex-col gap-5 px-6 pb-6">
      {['12월 25일 금요일', '12월 24일 목요일', '12월 22일 화요일'].map((date, index) => (
        <div key={date}>
          <DateGroupHeader date={date} count={index === 0 ? 1 : 3} className="mb-2.5" />
          <div className="grid grid-cols-3 gap-2">
            <MediaThumb className="w-full" />
            {index > 0 && (
              <>
                <MediaThumb className="w-full" />
                <MediaThumb className="w-full" />
              </>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export function AlbumOverview({ connected, empty, readOnly }: AlbumOverviewProps) {
  const { search } = useLocation();
  const records = useAlbumStore((state) => state.records);

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-[402px] flex-col bg-background">
      <main className="relative flex flex-1 flex-col">
        <h1
          className={`px-6 pt-6 pb-5 text-xl leading-7 font-bold ${connected ? '' : 'opacity-20'}`}
        >
          앨범
        </h1>
        {!connected && (
          <>
            <div className="pointer-events-none opacity-20">
              <AlbumConnectionBackdrop />
            </div>
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-6 text-center">
              <p className="text-base leading-6 font-bold break-keep">
                커플 연결 후 연인과
                <br />
                둘만의 앨범을 채워 보세요
              </p>
              <Button asChild size="cta-sm">
                <Link to={PATHS.coupleConnect}>연결하기</Link>
              </Button>
            </div>
          </>
        )}
        {connected && (empty || records.length === 0) && (
          <div className="flex flex-1 flex-col items-center justify-center gap-2.5 px-6 pb-14 text-center">
            <p className="text-sm leading-5 font-bold">아직 남긴 순간이 없어요.</p>
            <p className="text-[13px] leading-5 text-muted-foreground">
              일정을 등록해서 그날의 순간을
              <br />
              남겨 보세요.
            </p>
          </div>
        )}
        {connected && !empty && records.length > 0 && (
          <AlbumDateList records={records} search={search} />
        )}
      </main>
      <BottomNav
        className="sticky bottom-0 shrink-0"
        activeTab="album"
        disabledTabs={!connected || readOnly ? ['record'] : []}
        camera={{}}
        paths={{
          question: connected ? `${PATHS.home}${search}` : PATHS.homeBeforeLink,
          schedule: PATHS.schedule,
          record: PATHS.record,
          album: `${PATHS.album}${search}`,
          my: PATHS.my,
        }}
      />
    </div>
  );
}
