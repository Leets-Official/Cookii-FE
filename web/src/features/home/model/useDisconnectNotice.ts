import { useState } from 'react';

const STORAGE_KEY = 'cookii:disconnect-notice';

function readSeenDate() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

/** 연결 끊김 안내를 끊긴 날짜마다 한 번만 보여줍니다. */
export function useDisconnectNotice(disconnectedOn?: string) {
  const [seenDate, setSeenDate] = useState(readSeenDate);

  function closeNotice() {
    if (!disconnectedOn) return;
    setSeenDate(disconnectedOn);
    try {
      localStorage.setItem(STORAGE_KEY, disconnectedOn);
    } catch {
      // 저장소를 쓸 수 없으면 이번 화면에서만 닫힌 상태를 유지합니다.
    }
  }

  return { isNoticeOpen: !!disconnectedOn && seenDate !== disconnectedOn, closeNotice };
}
