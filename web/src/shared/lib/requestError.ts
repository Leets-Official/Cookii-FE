export type RequestErrorReason = 'network' | 'server';

/** 다시 시도하면 될 수 있는 요청 실패입니다. */
export class RequestError extends Error {
  readonly reason: RequestErrorReason;

  constructor(reason: RequestErrorReason) {
    super(reason);
    this.name = 'RequestError';
    this.reason = reason;
  }
}
