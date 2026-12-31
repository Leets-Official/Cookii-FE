import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ImageWithFallback } from '@/shared/ui';
import editPlaceholder from '../assets/record_edit_placeholder.svg';
import detailPlaceholder from '../assets/record_placeholder.svg';
import type { AlbumRecord } from '../model/types';

interface AlbumRecordMediaProps {
  record: AlbumRecord;
  position: number;
  total: number;
  editing: boolean;
  onPrevious?: () => void;
  onNext?: () => void;
}

export function AlbumRecordMedia({
  record,
  position,
  total,
  editing,
  onPrevious,
  onNext,
}: AlbumRecordMediaProps) {
  const touchStart = useRef<{ identifier: number; x: number; y: number } | null>(null);
  const placeholder = editing ? editPlaceholder : detailPlaceholder;

  useEffect(() => {
    function cancelMultiTouch(event: TouchEvent) {
      if (event.touches.length > 1) touchStart.current = null;
    }

    // 미디어 밖에 닿은 두 번째 손가락도 현재 스와이프를 취소합니다.
    document.addEventListener('touchstart', cancelMultiTouch, { capture: true, passive: true });
    return () => document.removeEventListener('touchstart', cancelMultiTouch, true);
  }, []);

  const fallback = (
    <div className="relative w-full bg-zinc-800">
      <img src={placeholder} alt="" className="block h-auto w-full" />
      <p className="absolute inset-0 grid place-items-center px-4 text-center text-[13px] text-zinc-400">
        선택한 사진 또는 영상
      </p>
    </div>
  );

  return (
    <div
      className="group relative touch-pan-y bg-zinc-800"
      onTouchStart={(event) => {
        const touch = event.touches.length === 1 ? event.changedTouches.item(0) : null;
        touchStart.current = touch
          ? { identifier: touch.identifier, x: touch.clientX, y: touch.clientY }
          : null;
      }}
      onTouchEnd={(event) => {
        const start = touchStart.current;
        touchStart.current = null;
        if (!start || event.touches.length !== 0 || event.changedTouches.length !== 1) return;

        const touch = event.changedTouches.item(0);
        if (touch?.identifier !== start.identifier) return;

        const dx = touch.clientX - start.x;
        const dy = touch.clientY - start.y;
        if (Math.abs(dx) < 48 || Math.abs(dx) <= Math.abs(dy)) return;
        if (dx > 0) onPrevious?.();
        else onNext?.();
      }}
      onTouchCancel={() => {
        touchStart.current = null;
      }}
    >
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
      {onPrevious && (
        <button
          type="button"
          aria-label="이전 기록"
          className="absolute top-1/2 left-2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-zinc-900/80 text-white opacity-0 focus-visible:opacity-100 [@media(hover:hover)]:group-hover:opacity-100"
          onClick={onPrevious}
        >
          <ChevronLeft aria-hidden="true" className="size-5" />
        </button>
      )}
      {onNext && (
        <button
          type="button"
          aria-label="다음 기록"
          className="absolute top-1/2 right-2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-zinc-900/80 text-white opacity-0 focus-visible:opacity-100 [@media(hover:hover)]:group-hover:opacity-100"
          onClick={onNext}
        >
          <ChevronRight aria-hidden="true" className="size-5" />
        </button>
      )}
    </div>
  );
}
