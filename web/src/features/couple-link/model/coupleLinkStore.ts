import { create } from 'zustand';

interface CoupleLinkState {
  isConnected: boolean;
  setIsConnected: (isConnected: boolean) => void;
}

/** API 연동 전까지 쓰는 커플 연결 상태입니다. API를 연동하면 서버의 연결 상태로 바꿉니다. */
export const useCoupleLinkStore = create<CoupleLinkState>()((set) => ({
  isConnected: false,
  setIsConnected: (isConnected) => set({ isConnected }),
}));
