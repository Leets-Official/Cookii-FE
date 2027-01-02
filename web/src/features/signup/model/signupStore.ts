import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CalendarDate } from '@/shared/ui';

export type SignupStep = 'profile' | 'couple-date';

export interface Agreements {
  terms: boolean;
  privacy: boolean;
  ai: boolean;
}

interface SignupValues {
  /** 가입을 시작한 로그인 방법. 다른 방법으로 로그인하면 다른 계정으로 봅니다. */
  provider: string | null;
  isCompleted: boolean;
  step: SignupStep;
  name: string;
  birthday: CalendarDate | null;
  startedOn: CalendarDate | null;
  agreements: Agreements;
}

interface SignupState extends SignupValues {
  update: (values: Partial<SignupValues>) => void;
  start: (provider: string) => void;
  complete: () => void;
}

const INITIAL_VALUES: SignupValues = {
  provider: null,
  isCompleted: false,
  step: 'profile',
  name: '',
  birthday: null,
  startedOn: null,
  agreements: { terms: false, privacy: false, ai: false },
};

/** 가입하다가 앱을 나가도 멈춘 단계와 입력한 값이 남도록 휴대폰에 저장합니다. */
export const useSignupStore = create<SignupState>()(
  persist(
    (set) => ({
      ...INITIAL_VALUES,
      update: (values) => set(values),
      start: (provider) =>
        set((state) =>
          state.provider === provider && !state.isCompleted
            ? state
            : { ...INITIAL_VALUES, provider },
        ),
      complete: () => set({ ...INITIAL_VALUES, isCompleted: true }),
    }),
    { name: 'cookii:signup' },
  ),
);
