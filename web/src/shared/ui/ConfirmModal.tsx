import { useRef } from 'react';
import { AlertDialog } from 'radix-ui';
import { Button } from '@/shared/ui/button';

interface ConfirmModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  confirmLabel?: string;
  /** 비워 두면 확인 버튼 하나만 표시합니다. */
  cancelLabel?: string;
  onConfirm: () => void;
}

export function ConfirmModal({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel = '확인',
  cancelLabel,
  onConfirm,
}: ConfirmModalProps) {
  // 버튼 밖에서 open으로 여닫으면 Radix가 연 버튼을 몰라서, 닫을 때 돌아갈 곳을 기억합니다.
  const openerRef = useRef<HTMLElement | null>(null);
  const confirmButtonRef = useRef<HTMLButtonElement>(null);

  return (
    <AlertDialog.Root open={open} onOpenChange={onOpenChange}>
      <AlertDialog.Portal>
        <AlertDialog.Overlay className="fixed inset-0 z-50 bg-black/45 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <AlertDialog.Content
          onOpenAutoFocus={(event) => {
            openerRef.current = document.activeElement as HTMLElement | null;
            // Radix는 취소 버튼에만 초기 포커스를 주므로, 없을 때는 확인 버튼으로 옮깁니다.
            if (cancelLabel) return;
            event.preventDefault();
            confirmButtonRef.current?.focus();
          }}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            openerRef.current?.focus();
          }}
          {...(!description && { 'aria-describedby': undefined })}
          className="fixed top-1/2 left-1/2 z-50 flex max-h-[calc(100dvh-2rem)] w-78 max-w-[calc(100%-2rem)] flex-col -translate-x-1/2 -translate-y-1/2 rounded-[16px] border bg-popover px-[23px] pt-[29px] pb-[23px] text-center font-noto text-popover-foreground outline-none data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0"
        >
          <AlertDialog.Title className="shrink-0 text-base leading-[23px] font-bold break-keep wrap-anywhere">
            {title}
          </AlertDialog.Title>
          {description && (
            <AlertDialog.Description className="mt-1 min-h-0 overflow-y-auto text-[13px] leading-5 break-keep wrap-anywhere whitespace-pre-line text-muted-foreground">
              {description}
            </AlertDialog.Description>
          )}
          <div className="mt-[25px] flex shrink-0 gap-3">
            {cancelLabel && (
              <AlertDialog.Cancel asChild>
                <Button
                  type="button"
                  variant="outline"
                  className="h-10.5 min-w-0 flex-1 rounded-md pb-0.5 text-sm font-normal"
                >
                  {cancelLabel}
                </Button>
              </AlertDialog.Cancel>
            )}
            <AlertDialog.Action asChild>
              <Button
                ref={confirmButtonRef}
                type="button"
                className="h-10.5 min-w-0 flex-1 rounded-md pb-0.5 text-sm font-bold"
                onClick={onConfirm}
              >
                {confirmLabel}
              </Button>
            </AlertDialog.Action>
          </div>
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}
