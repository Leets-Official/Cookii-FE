const MAX_NAME_LENGTH = 10;

const segmenter = new Intl.Segmenter('ko', { granularity: 'grapheme' });

/** 이름을 최대 10자로 자릅니다. 이모지도 1자로 셉니다. */
export function limitNameLength(name: string) {
  return Array.from(segmenter.segment(name), ({ segment }) => segment)
    .slice(0, MAX_NAME_LENGTH)
    .join('');
}
