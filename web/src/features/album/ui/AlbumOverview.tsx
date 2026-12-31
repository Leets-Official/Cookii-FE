import { Link, useLocation } from 'react-router';
import { PATHS } from '@/shared/constants';
import { BottomNav, MediaThumb } from '@/shared/ui';
import { formatAlbumDate } from '../lib/albumDate';
import { DAILY_RECORD_LIMIT, type AlbumRecord } from '../model/types';
import { useAlbumStore } from '../model/useAlbumStore';
import { DateGroupHeader } from './DateGroupHeader';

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

export function AlbumOverview() {
  const { search } = useLocation();
  const records = useAlbumStore((state) => state.records);

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-[402px] flex-col bg-background">
      <main className="relative flex flex-1 flex-col">
        <h1 className="px-6 pt-6 pb-5 text-xl leading-7 font-bold">앨범</h1>
        <AlbumDateList records={records} search={search} />
      </main>
      <BottomNav
        className="sticky bottom-0 shrink-0"
        activeTab="album"
        camera={{}}
        paths={{
          question: `${PATHS.home}${search}`,
          schedule: PATHS.schedule,
          record: PATHS.record,
          album: `${PATHS.album}${search}`,
          my: PATHS.my,
        }}
      />
    </div>
  );
}
