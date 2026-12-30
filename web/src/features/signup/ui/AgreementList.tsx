import { Checkbox } from '@/shared/ui';
import type { Agreements } from '../model/signupStore';

interface AgreementListProps {
  value: Agreements;
  onValueChange: (value: Agreements) => void;
}

const AGREEMENT_ITEMS: { key: keyof Agreements; label: string; hasDocument: boolean }[] = [
  { key: 'terms', label: '(필수) 이용약관 동의', hasDocument: true },
  { key: 'privacy', label: '(필수) 개인정보 수집·이용 동의', hasDocument: true },
  { key: 'ai', label: '(선택) AI 질문 이용 동의', hasDocument: false },
];

export function AgreementList({ value, onValueChange }: AgreementListProps) {
  const isAllAgreed = value.terms && value.privacy && value.ai;

  return (
    <div role="group" aria-label="약관 동의" className="font-noto">
      <Checkbox
        className="border-b pb-3"
        label={<span className="font-bold text-foreground">모두 동의 (선택 항목 포함)</span>}
        checked={isAllAgreed}
        onCheckedChange={(checked) => {
          const isAgreed = checked === true;
          onValueChange({ terms: isAgreed, privacy: isAgreed, ai: isAgreed });
        }}
      />
      <ul className="mt-[9px] grid gap-3">
        {AGREEMENT_ITEMS.map(({ key, label, hasDocument }) => (
          <li key={key} className="flex items-center justify-between gap-3">
            <Checkbox
              label={<span className="text-foreground">{label}</span>}
              checked={value[key]}
              onCheckedChange={(checked) => onValueChange({ ...value, [key]: checked === true })}
            />
            {hasDocument && (
              // 약관 노션 페이지 주소가 정해지면 앱 안에서 열리도록 연결합니다.
              <button
                type="button"
                aria-label={`${label} 내용 보기`}
                className="relative mr-1.5 shrink-0 rounded-sm text-xs leading-[14px] text-muted-foreground outline-none after:absolute after:-inset-x-2.5 after:-inset-y-2 focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                보기
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
