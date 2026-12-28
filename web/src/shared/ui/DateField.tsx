import { useState, type ChangeEvent } from 'react';
import { TextField, type TextFieldProps } from './TextField';

interface DateFieldProps extends Omit<
  TextFieldProps,
  'type' | 'inputMode' | 'maxLength' | 'onChange' | 'value' | 'defaultValue'
> {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}

function dateDigits(value: string) {
  return value.replace(/\D/g, '').slice(0, 8);
}

function formatDate(digits: string) {
  const year = digits.slice(0, 4);
  const month = digits.slice(4, 6);
  const day = digits.slice(6);

  return `${year}${year.length === 4 ? '. ' : ''}${month}${month.length === 2 ? '. ' : ''}${day}`;
}

export function DateField({
  value,
  defaultValue = '',
  onValueChange,
  placeholder = 'YYYY. MM. DD',
  ...props
}: DateFieldProps) {
  const [draft, setDraft] = useState(() => dateDigits(defaultValue));
  const digits = value === undefined ? draft : dateDigits(value);

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget;
    let nextDigits = dateDigits(input.value);
    let caretDigits = dateDigits(
      input.value.slice(0, input.selectionStart ?? input.value.length),
    ).length;
    const inputType = 'inputType' in event.nativeEvent ? event.nativeEvent.inputType : undefined;

    // Treat deletion of a generated separator as deletion of the adjacent digit.
    if (
      nextDigits === digits &&
      (inputType === 'deleteContentBackward' || inputType === 'deleteContentForward')
    ) {
      const deletedIndex = inputType === 'deleteContentBackward' ? caretDigits - 1 : caretDigits;

      if (deletedIndex >= 0 && deletedIndex < digits.length) {
        nextDigits = digits.slice(0, deletedIndex) + digits.slice(deletedIndex + 1);
        caretDigits = deletedIndex;
      }
    }

    const formatted = formatDate(nextDigits);
    const caretPosition = formatDate(nextDigits.slice(0, caretDigits)).length;

    if (value === undefined) setDraft(nextDigits);
    onValueChange?.(formatted);

    requestAnimationFrame(() => {
      if (document.activeElement === input && input.value === formatted) {
        input.setSelectionRange(caretPosition, caretPosition);
      }
    });
  }

  return (
    <TextField
      {...props}
      type="text"
      inputMode="numeric"
      placeholder={placeholder}
      value={formatDate(digits)}
      onChange={handleChange}
    />
  );
}
