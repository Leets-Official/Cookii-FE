import type { ChangeEvent, CompositionEvent, FormEvent } from 'react';
import { Button, DateWheelField, TextField } from '@/shared/ui';
import { limitNameLength } from '../lib/limitNameLength';
import { useSignupStore } from '../model/signupStore';
import { SignupHeading } from './SignupHeading';

interface ProfileFormProps {
  onNext: () => void;
}

export function ProfileForm({ onNext }: ProfileFormProps) {
  const { name, birthday, update } = useSignupStore();
  const isComplete = name.trim() !== '' && birthday !== null;

  function handleNameChange(event: ChangeEvent<HTMLInputElement>) {
    const { value } = event.currentTarget;
    const isComposing = 'isComposing' in event.nativeEvent && event.nativeEvent.isComposing;
    // 한글을 조합하는 중에 자르면 글자가 깨져서, 조합이 끝난 뒤에 자릅니다.
    update({ name: isComposing ? value : limitNameLength(value) });
  }

  function handleCompositionEnd(event: CompositionEvent<HTMLInputElement>) {
    update({ name: limitNameLength(event.currentTarget.value) });
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!isComplete) return;
    update({ name: limitNameLength(name.trim()), step: 'couple-date' });
    onNext();
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-1 flex-col px-6 pt-[104px] pb-[35px]">
      <SignupHeading title="나를 소개해 주세요" description="이름은 나중에 바꿀 수 있어요." />
      <div className="mt-[71px] mb-8 grid gap-[30px]">
        <TextField
          label="이름 또는 애칭"
          autoComplete="nickname"
          value={name}
          onChange={handleNameChange}
          onCompositionEnd={handleCompositionEnd}
        />
        <DateWheelField
          label="생일"
          value={birthday}
          onValueChange={(value) => update({ birthday: value })}
        />
      </div>
      <Button type="submit" size="cta" className="mt-auto" disabled={!isComplete}>
        다음
      </Button>
    </form>
  );
}
