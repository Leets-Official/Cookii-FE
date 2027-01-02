import type { FormEvent } from 'react';
import { Button, DateWheelField } from '@/shared/ui';
import { useSignupStore } from '../model/signupStore';
import { AgreementList } from './AgreementList';
import { SignupHeading } from './SignupHeading';

interface CoupleDateFormProps {
  onNext: () => void;
}

export function CoupleDateForm({ onNext }: CoupleDateFormProps) {
  const { startedOn, agreements, update } = useSignupStore();
  const isComplete = startedOn !== null && agreements.terms && agreements.privacy;

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (isComplete) onNext();
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-1 flex-col px-6 pt-[72px] pb-[75px]">
      <SignupHeading title="언제부터 만났나요?" description="정확하지 않아도 괜찮아요." />
      <div className="mt-[71px] mb-8">
        <DateWheelField
          label="만나기 시작한 날"
          value={startedOn}
          onValueChange={(value) => update({ startedOn: value })}
        />
      </div>
      <div className="mt-auto">
        <AgreementList
          value={agreements}
          onValueChange={(value) => update({ agreements: value })}
        />
        <Button type="submit" size="cta" className="mt-[17px]" disabled={!isComplete}>
          다음
        </Button>
      </div>
    </form>
  );
}
