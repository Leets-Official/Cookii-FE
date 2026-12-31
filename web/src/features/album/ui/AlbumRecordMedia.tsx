import { ImageWithFallback } from '@/shared/ui';
import detailPlaceholder from '../assets/record_placeholder.svg';
import type { AlbumRecord } from '../model/types';

interface AlbumRecordMediaProps {
  record: AlbumRecord;
  position: number;
  total: number;
}

export function AlbumRecordMedia({ record, position, total }: AlbumRecordMediaProps) {
  const fallback = (
    <div className="relative w-full bg-zinc-800">
      <img src={detailPlaceholder} alt="" className="block h-auto w-full" />
      <p className="absolute inset-0 grid place-items-center px-4 text-center text-[13px] text-zinc-400">
        선택한 사진 또는 영상
      </p>
    </div>
  );

  return (
    <div className="relative bg-zinc-800">
      {record.kind === 'video' && record.mediaUrl ? (
        <video
          aria-label="기록 영상"
          className="block max-h-105 w-full object-contain"
          controls
          playsInline
          poster={record.thumbnailUrl}
          src={record.mediaUrl}
        />
      ) : (
        <ImageWithFallback
          src={record.mediaUrl}
          alt="기록 사진"
          className="block max-h-105 w-full object-contain"
          fallback={fallback}
        />
      )}
      <p
        aria-live="polite"
        className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-zinc-900 px-2.5 py-0.5 text-[11px] leading-4 text-white"
      >
        {position} / {total}
      </p>
    </div>
  );
}
