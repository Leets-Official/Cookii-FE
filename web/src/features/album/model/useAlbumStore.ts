import { create } from 'zustand';
import { getAlbumMock } from './albumMock';
import type { AlbumRecord } from './types';

interface AlbumState {
  records: AlbumRecord[];
  representativeByDate: Record<string, string>;
  saveComment: (record: AlbumRecord, comment: string) => void;
  setRepresentative: (record: AlbumRecord) => void;
  removeRecord: (record: AlbumRecord) => void;
}

/** 앨범 UI에서 여러 화면이 같은 목 데이터를 사용합니다. */
export const useAlbumStore = create<AlbumState>((set) => ({
  records: getAlbumMock(new Date()),
  representativeByDate: {},
  saveComment: (record, comment) =>
    set((state) => ({
      records: state.records.map((item) =>
        item.id === record.id ? { ...item, myComment: comment } : item,
      ),
    })),
  setRepresentative: (record) =>
    set((state) => ({
      representativeByDate: { ...state.representativeByDate, [record.date]: record.id },
    })),
  removeRecord: (record) =>
    set((state) => {
      const representativeByDate = { ...state.representativeByDate };
      if (representativeByDate[record.date] === record.id) delete representativeByDate[record.date];

      return {
        records: state.records.filter((item) => item.id !== record.id),
        representativeByDate,
      };
    }),
}));
