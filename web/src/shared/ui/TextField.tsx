import { useId, type ComponentProps } from 'react';
import { cn } from '@/shared/lib/utils';

export interface TextFieldProps extends ComponentProps<'input'> {
  label: string;
  errorMessage?: string;
}

export function TextField({
  id,
  className,
  label,
  errorMessage,
  placeholder = ' ',
  'aria-describedby': describedBy,
  'aria-invalid': invalid,
  ...props
}: TextFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = errorMessage ? `${inputId}-error` : undefined;

  return (
    <div
      className={cn(
        'grid min-w-0 gap-1.5 [--field-error:#dc2626] dark:[--field-error:var(--destructive)]',
        className,
      )}
    >
      <label
        htmlFor={inputId}
        className="text-[13px] leading-[17px] font-bold text-[#52525b] dark:text-muted-foreground"
      >
        {label}
      </label>
      <input
        {...props}
        id={inputId}
        placeholder={placeholder}
        aria-describedby={[describedBy, errorId].filter(Boolean).join(' ') || undefined}
        aria-invalid={errorMessage ? true : invalid}
        className={cn(
          'h-12 w-full min-w-0 rounded-lg border-[1.5px] border-zinc-300 bg-background px-4 text-[15px] text-zinc-900 outline-none placeholder:text-[#a1a1aa] disabled:opacity-50 dark:border-input dark:text-foreground',
          'not-placeholder-shown:border-[#71717a] focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900 dark:not-placeholder-shown:border-muted-foreground dark:focus:border-foreground dark:focus:ring-foreground',
          'aria-invalid:border-(--field-error) aria-invalid:focus:border-(--field-error) aria-invalid:focus:ring-(--field-error) dark:aria-invalid:border-(--field-error) dark:aria-invalid:focus:border-(--field-error) dark:aria-invalid:focus:ring-(--field-error)',
        )}
      />
      {errorMessage && (
        <p id={errorId} className="px-0.5 text-xs leading-4 text-(--field-error)">
          {errorMessage}
        </p>
      )}
    </div>
  );
}
