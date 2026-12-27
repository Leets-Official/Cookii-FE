import { useRef, type ReactNode } from 'react';
import { Dialog } from 'radix-ui';
import { Button } from '@/shared/ui/button';

interface BottomSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  children?: ReactNode;
  confirmLabel?: string;
  confirmDisabled?: boolean;
  /** 비워 두면 하단 버튼을 표시하지 않습니다. 시트는 사용하는 쪽에서 닫습니다. */
  onConfirm?: () => void;
}

export function BottomSheet({
  open,
  onOpenChange,
  title,
  children,
  confirmLabel = '확인',
  confirmDisabled = false,
  onConfirm,
}: BottomSheetProps) {
  // 버튼 밖에서 open으로 여닫으면 Radix가 연 버튼을 몰라서, 닫을 때 돌아갈 곳을 기억합니다.
  const openerRef = useRef<HTMLElement | null>(null);

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/45 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Dialog.Content
          onOpenAutoFocus={() => {
            openerRef.current = document.activeElement as HTMLElement | null;
          }}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            openerRef.current?.focus();
          }}
          aria-describedby={undefined}
          className="fixed inset-x-0 bottom-0 z-50 mx-auto flex max-h-[85dvh] min-h-70 w-full max-w-md flex-col rounded-t-[24px] bg-popover px-6 pt-2.5 pb-[max(1.25rem,env(safe-area-inset-bottom))] text-popover-foreground outline-none data-[state=closed]:animate-out data-[state=closed]:slide-out-to-bottom data-[state=open]:animate-in data-[state=open]:slide-in-from-bottom"
        >
          <div aria-hidden="true" className="mx-auto h-1 w-9 shrink-0 rounded-full bg-input" />
          <Dialog.Title className="mt-3.5 font-noto text-base leading-[23px] font-bold">
            {title}
          </Dialog.Title>
          <div className="min-h-0 flex-1 overflow-y-auto py-4">{children}</div>
          {onConfirm && (
            <Button
              type="button"
              size="cta"
              className="rounded-[12px] font-noto text-sm"
              disabled={confirmDisabled}
              onClick={onConfirm}
            >
              {confirmLabel}
            </Button>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
