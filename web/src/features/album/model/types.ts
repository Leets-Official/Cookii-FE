type AlbumOwner = 'me' | 'partner';

export interface AlbumRecord {
  id: string;
  date: string;
  time: string;
  place?: string;
  owner: AlbumOwner;
  kind: 'photo' | 'video';
  mediaUrl?: string;
  thumbnailUrl?: string;
  myComment?: string;
  partnerComment?: string;
  usedInMemoryQuestion?: boolean;
}

export const ALBUM_OWNER_NAMES: Record<AlbumOwner, string> = { me: '사이', partner: '연인' };
export const DAILY_RECORD_LIMIT = 3;
export const COMMENT_LIMIT = 100;
