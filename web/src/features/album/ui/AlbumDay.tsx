import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { PATHS } from '@/shared/constants';
import { Button, ConfirmModal, Header, MediaThumb } from '@/shared/ui';
import { formatAlbumDate } from '../lib/albumDate';
import { ALBUM_OWNER_NAMES, DAILY_RECORD_LIMIT } from '../model/types';
import { useAlbumStore } from '../model/useAlbumStore';

export function AlbumDay({ date }: { date: string }) {
  const { search, state } = useLocation();
  const navigate = useNavigate();
  const records = useAlbumStore((album) => album.records).filter((record) => record.date === date);
  const [limitOpen, setLimitOpen] = useState(false);
  const atLimit = records.length >= DAILY_RECORD_LIMIT;
  const fromAlbum = (state as { fromAlbum?: boolean } | null)?.fromAlbum;

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-[402px] flex-col bg-background">
      <Header
        className="sticky top-0 z-10 shrink-0 border-muted"
        onBack={() =>
          void (fromAlbum ? navigate(-1) : navigate(`${PATHS.album}${search}`, { replace: true }))
        }
      />
      <main className="flex flex-1 flex-col px-6 pt-6">
        <h1 className="text-xl leading-7 font-bold">{formatAlbumDate(date)}</h1>
        <p className="mt-0.5 text-xs leading-4 text-muted-foreground">{records.length}개의 기록</p>
        <ul className="mt-5 grid grid-cols-2 gap-x-3 gap-y-5">
          {records.map((record) => {
            const preview = (
              <>
                <div className="relative">
                  <MediaThumb src={record.thumbnailUrl} className="w-full" />
                  <span className="absolute inset-0 grid place-items-center px-2 text-center text-xs text-muted-foreground">
                    {record.kind === 'photo' ? '사진' : '짧은 비디오'}
                  </span>
                </div>
                <p className="mt-1 text-[11px] leading-4 text-muted-foreground">
                  {ALBUM_OWNER_NAMES[record.owner]} · {record.time}
                </p>
              </>
            );

            return (
              <li key={record.id} className="min-w-0">
                {record.owner === 'me' ? (
                  <Link
                    to={`${PATHS.recordDetail(record.id)}${search}`}
                    state={{ fromDay: true }}
                    className="block rounded-lg outline-none focus-visible:ring-3"
                  >
                    {preview}
                  </Link>
                ) : (
                  preview
                )}
              </li>
            );
          })}
        </ul>
        <div className="mt-auto pt-6 pb-8">
          <Button
            type="button"
            size="cta"
            variant="outline"
            className="rounded-xl border border-border text-sm"
            aria-disabled={!atLimit}
            onClick={atLimit ? () => setLimitOpen(true) : undefined}
          >
            기록 추가
          </Button>
        </div>
      </main>
      <ConfirmModal
        open={limitOpen}
        onOpenChange={setLimitOpen}
        title={`오늘의 기록 ${DAILY_RECORD_LIMIT}개를 모두 남겼어요`}
        onConfirm={() => setLimitOpen(false)}
      />
    </div>
  );
}
