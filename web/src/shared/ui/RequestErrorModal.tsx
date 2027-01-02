import { useRef, useState } from 'react';
import { RequestError } from '@/shared/lib';
import { ConfirmModal } from './ConfirmModal';

interface RequestErrorModalProps {
  title?: string;
  /** 요청이 실패했을 때의 오류. 없으면 팝업을 닫습니다. */
  error: Error | null;
  onClose: () => void;
  onRetry: () => void;
}

/** 인터넷이나 서버 문제로 요청을 처리하지 못했을 때의 공통 팝업(G6)입니다. */
export function RequestErrorModal({
  title = '처리하지 못했어요',
  error,
  onClose,
  onRetry,
}: RequestErrorModalProps) {
  // 닫히는 동안 문구가 바뀌지 않도록 마지막 오류를 남겨 둡니다.
  const [lastError, setLastError] = useState(error);
  if (error && error !== lastError) setLastError(error);

  // '다시 시도'를 눌러도 팝업이 닫히므로, 이때는 닫기로 처리하지 않습니다.
  const isRetrying = useRef(false);
  const isNetworkError = lastError instanceof RequestError && lastError.reason === 'network';

  return (
    <ConfirmModal
      open={error !== null}
      onOpenChange={(open) => {
        if (!open && !isRetrying.current) onClose();
        isRetrying.current = false;
      }}
      title={title}
      description={
        isNetworkError
          ? '인터넷 연결을 확인하고 다시 시도해 주세요.'
          : '잠시 후 다시 시도해 주세요.'
      }
      cancelLabel="닫기"
      confirmLabel="다시 시도"
      onConfirm={() => {
        isRetrying.current = true;
        onRetry();
      }}
    />
  );
}
