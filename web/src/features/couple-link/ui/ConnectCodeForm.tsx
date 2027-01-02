import { useState, type FormEvent } from 'react';
import { Button, RequestErrorModal, TextField } from '@/shared/ui';
import { useConnectCode } from '../model/useConnectCode';

interface ConnectCodeFormProps {
  /** API 연동 전까지 locked, offline, server-error 상태를 고릅니다. */
  mock: string | null;
  onConnect: () => void;
}

const CODE_LENGTH = 6;

export function ConnectCodeForm({ mock, onConnect }: ConnectCodeFormProps) {
  const [code, setCode] = useState('');
  const { connect, errorMessage, isLocked, clearError, requestError, closeRequestError, retry } =
    useConnectCode({ mock, onConnect });

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (code.length === CODE_LENGTH) connect(code);
  }

  return (
    <form onSubmit={handleSubmit}>
      {/* 오류 문구가 나와도 버튼이 밀리지 않도록 자리를 미리 둡니다. */}
      <div className="min-h-[115px]" aria-live="polite">
        <TextField
          className="[&_input]:disabled:text-faint-foreground [&_input]:disabled:opacity-100"
          label="초대 코드를 받았나요?"
          placeholder="상대방 코드 입력"
          inputMode="numeric"
          autoComplete="off"
          disabled={isLocked}
          errorMessage={errorMessage}
          value={code}
          onChange={(event) => {
            setCode(event.currentTarget.value.replace(/\D/g, '').slice(0, CODE_LENGTH));
            clearError();
          }}
        />
      </div>
      <Button type="submit" size="cta" disabled={isLocked || code.length < CODE_LENGTH}>
        연결하기
      </Button>
      <RequestErrorModal error={requestError} onClose={closeRequestError} onRetry={retry} />
    </form>
  );
}
