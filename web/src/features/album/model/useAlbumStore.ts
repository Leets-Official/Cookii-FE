import { create } from 'zustand';
import { getAlbumMock } from './albumMock';
import type { AlbumRecord } from './types';

interface AlbumState {
  records: AlbumRecord[];
  representativeByDate: Record<string, string>;
  setRepresentative: (record: AlbumRecord) => void;
}

/** 앨범 UI에서 여러 화면이 같은 목 데이터를 사용합니다. */
export const useAlbumStore = create<AlbumState>((set) => ({
  records: getAlbumMock(new Date()),
  representativeByDate: {},
  setRepresentative: (record) =>
    set((state) => ({
      representativeByDate: { ...state.representativeByDate, [record.date]: record.id },
    })),
}));
