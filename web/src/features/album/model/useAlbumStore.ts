import { create } from 'zustand';
import { getAlbumMock } from './albumMock';
import type { AlbumRecord } from './types';

/** 앨범 UI에서 여러 화면이 같은 목 데이터를 사용합니다. */
export const useAlbumStore = create<{ records: AlbumRecord[] }>(() => ({
  records: getAlbumMock(new Date()),
}));
