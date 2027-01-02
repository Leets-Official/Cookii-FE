import { useId, useState } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router';
import samplePhoto from '@/shared/assets/ui/media_placeholder.svg';
import { PATHS } from '@/shared/constants';
import { Button, ConfirmModal, Header, HeaderTextButton } from '@/shared/ui';
import { formatAlbumDate } from '../lib/albumDate';
import { ALBUM_OWNER_NAMES, COMMENT_LIMIT, type AlbumRecord } from '../model/types';
import { useAlbumStore } from '../model/useAlbumStore';
import { AlbumRecordMedia } from './AlbumRecordMedia';

type RecordDialog =
  | { type: 'delete' | 'partner-deleted' }
  | { type: 'save-failed' | 'delete-failed'; retry: () => void };

interface AlbumRecordViewerProps {
  record: AlbumRecord;
  siblings: AlbumRecord[];
  readOnly: boolean;
}

function AlbumRecordViewer({ record, siblings, readOnly }: AlbumRecordViewerProps) {
  const navigate = useNavigate();
  const { search, state: locationState } = useLocation();
  const [searchParams] = useSearchParams();
  const counterId = useId();
  const [draft, setDraft] = useState<string | null>(null);
  const [dialog, setDialog] = useState<RecordDialog | null>(null);
  const representativeId = useAlbumStore((album) => album.representativeByDate[record.date]);
  const saveComment = useAlbumStore((album) => album.saveComment);
  const setRepresentative = useAlbumStore((album) => album.setRepresentative);
  const removeRecord = useAlbumStore((album) => album.removeRecord);
  const mock = searchParams.get('mock');
  const fromDay = (locationState as { fromDay?: boolean } | null)?.fromDay;
  const position = siblings.findIndex((sibling) => sibling.id === record.id);
  const previous = siblings[position - 1];
  const next = siblings[position + 1];
  const isMine = record.owner === 'me';
  const isEditing = draft !== null;
  const isRepresentative = representativeId === record.id;
  const downloadUrl = record.mediaUrl ?? (record.kind === 'photo' ? samplePhoto : undefined);

  function goToDay() {
    if (fromDay) void navigate(-1);
    else void navigate(`${PATHS.albumDay(record.date)}${search}`, { replace: true });
  }

  function showRecord(id: string) {
    void navigate(`${PATHS.recordDetail(id)}${search}`, { replace: true, state: locationState });
  }

  function finishDelete() {
    removeRecord(record);
    goToDay();
  }

  function trySave(save: () => void, retry = false) {
    if (!isMine && mock === 'partner-deleted') {
      setDraft(null);
      setDialog({ type: 'partner-deleted' });
    } else if (mock === 'save-failed' && !retry) {
      setDialog({ type: 'save-failed', retry: () => trySave(save, true) });
    } else {
      save();
    }
  }

  function confirmDelete() {
    if (mock === 'delete-failed') {
      setDialog({ type: 'delete-failed', retry: finishDelete });
    } else {
      finishDelete();
    }
  }

  function dismissDialog() {
    if (dialog?.type === 'partner-deleted') finishDelete();
    setDialog((current) => (current === dialog ? null : current));
  }

  const dialogTitle = {
    delete: '기록을 삭제할까요?',
    'partner-deleted': '연인이 삭제한 기록이에요',
    'save-failed': '저장하지 못했어요',
    'delete-failed': '삭제하지 못했어요',
  };
  const isFailure = dialog?.type === 'save-failed' || dialog?.type === 'delete-failed';
  const deleteDescription = '연인의 앨범에서도 사라지고\n되돌릴 수 없어요.';

  return (
    <div className="min-h-dvh bg-zinc-900">
      <div className="mx-auto min-h-dvh w-full max-w-[402px] text-white">
        <Header
          className="relative h-16 border-0 bg-transparent"
          onBack={isEditing ? () => setDraft(null) : goToDay}
        >
          <div className="pointer-events-none absolute inset-x-16 flex flex-col items-center gap-0.5 text-center">
            <h1 className="text-sm leading-5 font-bold">{formatAlbumDate(record.date)}</h1>
            <p className="text-[11px] leading-4 text-zinc-400">
              {[record.time, record.place, ALBUM_OWNER_NAMES[record.owner]]
                .filter(Boolean)
                .join(' · ')}
            </p>
          </div>
          {isMine && (
            <HeaderTextButton
              className="text-[13px] text-zinc-400 disabled:opacity-50"
              disabled={readOnly}
              onClick={() => setDialog({ type: 'delete' })}
            >
              삭제
            </HeaderTextButton>
          )}
        </Header>

        <main>
          <AlbumRecordMedia
            record={record}
            position={position + 1}
            total={siblings.length}
            editing={isEditing}
            onPrevious={!isEditing && previous ? () => showRecord(previous.id) : undefined}
            onNext={!isEditing && next ? () => showRecord(next.id) : undefined}
          />

          <div className="px-6 pt-3 pb-8">
            <dl className="space-y-1.5 text-[13px] leading-6">
              {!isEditing && (
                <div className="grid grid-cols-[34px_1fr] gap-3">
                  <dt className="font-bold">{ALBUM_OWNER_NAMES.me}</dt>
                  <dd className="min-w-0">
                    <button
                      type="button"
                      aria-label={record.myComment ? '내 한마디 수정' : '한마디 남기기'}
                      className="block w-full rounded-sm text-left wrap-anywhere text-zinc-400 focus-visible:ring-3 disabled:text-zinc-500"
                      disabled={readOnly}
                      onClick={() => setDraft(record.myComment ?? '')}
                    >
                      {record.myComment ? (
                        <span className="text-white">{record.myComment}</span>
                      ) : (
                        '한마디 남기기'
                      )}
                    </button>
                  </dd>
                </div>
              )}
              <div className="grid grid-cols-[34px_1fr] gap-3">
                <dt className="font-bold">{ALBUM_OWNER_NAMES.partner}</dt>
                <dd className="wrap-anywhere">
                  {record.partnerComment || (
                    <span className="text-zinc-400">아직 남긴 한마디가 없어요.</span>
                  )}
                </dd>
              </div>
            </dl>

            {isEditing ? (
              <form
                className="mt-4 -mx-2"
                onSubmit={(event) => {
                  event.preventDefault();
                  const comment = draft.trim();
                  if (!comment) return;
                  trySave(() => {
                    saveComment(record, comment);
                    setDraft(null);
                  });
                }}
              >
                <div className="flex min-h-13 items-center gap-2 rounded-[10px] border border-zinc-600 bg-zinc-800 px-3 focus-within:border-zinc-400">
                  <input
                    aria-label="내 한마디"
                    aria-describedby={counterId}
                    className="min-w-0 flex-1 py-2 text-base outline-none sm:text-sm"
                    placeholder="한마디 남기기"
                    autoFocus
                    maxLength={COMMENT_LIMIT}
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                  />
                  <Button
                    type="submit"
                    variant="ghost"
                    className="min-h-11 px-1 text-sm font-bold text-white hover:bg-zinc-700 hover:text-white"
                    disabled={!draft.trim()}
                  >
                    저장
                  </Button>
                </div>
                <p
                  id={counterId}
                  className="mt-1.5 pr-3 text-right text-[11px] leading-4 text-zinc-400"
                >
                  {draft.length} / {COMMENT_LIMIT}
                </p>
              </form>
            ) : (
              <div className="mt-6 grid gap-2.5">
                <Button
                  type="button"
                  variant="outline"
                  size="cta"
                  className="h-[46px] border border-zinc-500 bg-transparent text-sm text-white hover:bg-zinc-800 hover:text-white"
                  disabled={readOnly}
                  aria-pressed={isRepresentative}
                  onClick={() => trySave(() => setRepresentative(record))}
                >
                  {isRepresentative ? '대표 사진으로 설정됨' : '대표 사진으로 정하기'}
                </Button>
                {downloadUrl ? (
                  <Button
                    asChild
                    size="cta"
                    className="h-[46px] border border-zinc-300 bg-white text-sm text-zinc-900 hover:bg-zinc-100"
                  >
                    <a
                      href={downloadUrl}
                      download={record.mediaUrl ? true : `cookii-${record.id}.svg`}
                    >
                      기기에 저장하기
                    </a>
                  </Button>
                ) : (
                  <Button
                    type="button"
                    size="cta"
                    className="h-[46px] border border-zinc-300 bg-white text-sm text-zinc-900 hover:bg-zinc-100"
                    aria-disabled="true"
                  >
                    기기에 저장하기
                  </Button>
                )}
              </div>
            )}
          </div>
        </main>
      </div>

      {dialog && (
        <ConfirmModal
          open
          onOpenChange={(open) => {
            if (!open) dismissDialog();
          }}
          title={dialogTitle[dialog.type]}
          description={
            dialog.type === 'delete'
              ? record.usedInMemoryQuestion
                ? `${deleteDescription}\n추억 질문에서도 사라져요.`
                : deleteDescription
              : isFailure
                ? '인터넷 연결을 확인하고 다시 시도해 주세요.'
                : undefined
          }
          cancelLabel={dialog.type === 'delete' ? '취소' : isFailure ? '닫기' : undefined}
          confirmLabel={dialog.type === 'delete' ? '삭제' : isFailure ? '다시 시도' : '확인'}
          onConfirm={() => {
            if (dialog.type === 'delete') confirmDelete();
            else if ('retry' in dialog) dialog.retry();
          }}
        />
      )}
    </div>
  );
}

interface AlbumRecordDetailProps {
  recordId?: string;
  readOnly: boolean;
}

export function AlbumRecordDetail({ recordId, readOnly }: AlbumRecordDetailProps) {
  const records = useAlbumStore((state) => state.records);
  const { search } = useLocation();
  const record = records.find((item) => item.id === recordId);

  if (!record) {
    return (
      <main className="grid min-h-dvh place-content-center gap-4 px-6 text-center">
        <h1 className="font-bold">기록을 찾을 수 없어요.</h1>
        <Button asChild size="cta-sm">
          <Link to={`${PATHS.album}${search}`}>앨범으로 돌아가기</Link>
        </Button>
      </main>
    );
  }

  return (
    <AlbumRecordViewer
      key={`${record.id}:${readOnly}`}
      record={record}
      siblings={records.filter((item) => item.date === record.date)}
      readOnly={readOnly}
    />
  );
}
