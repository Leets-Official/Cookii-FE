import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';
import { getDaysInCalendarMonth, isValidCalendarDate } from '@/shared/lib';
import { cn } from '@/shared/lib/utils';

export interface CalendarDate {
  year: number;
  month: number;
  day: number;
}

interface DateWheelFieldProps {
  label: string;
  value?: CalendarDate | null;
  onValueChange?: (value: CalendarDate) => void;
}

interface DateWheelColumnProps {
  unit: '년' | '월' | '일';
  value: number;
  max: number;
  onValueChange: (value: number) => void;
}

const WHEEL_ROW_HEIGHT = 40;
const WHEEL_ROW_STYLE = { height: WHEEL_ROW_HEIGHT };

function getLastMonth(year: number, today: CalendarDate) {
  return year === today.year ? today.month : 12;
}

function getLastDay(year: number, month: number, today: CalendarDate) {
  if (year === today.year && month === today.month) return today.day;

  return getDaysInCalendarMonth(year, month);
}

function limitToToday(date: CalendarDate, today: CalendarDate): CalendarDate {
  const year = Math.min(date.year, today.year);
  const month = Math.min(date.month, getLastMonth(year, today));
  const day = Math.min(date.day, getLastDay(year, month, today));

  return { year, month, day };
}

function formatDate({ year, month, day }: CalendarDate) {
  return [
    String(year).padStart(4, '0'),
    String(month).padStart(2, '0'),
    String(day).padStart(2, '0'),
  ].join('. ');
}

function DateWheelColumn({ unit, value, max, onValueChange }: DateWheelColumnProps) {
  const id = useId();
  const list = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const element = list.current;
    if (element && Math.round(element.scrollTop / WHEEL_ROW_HEIGHT) + 1 !== value) {
      element.scrollTop = (value - 1) * WHEEL_ROW_HEIGHT;
    }
  }, [max, value]);

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    let next: number;
    switch (event.key) {
      case 'ArrowUp':
        next = value - 1;
        break;
      case 'ArrowDown':
        next = value + 1;
        break;
      case 'Home':
        next = 1;
        break;
      case 'End':
        next = max;
        break;
      case 'Enter':
      case ' ':
        next = value;
        break;
      default:
        return;
    }

    event.preventDefault();
    onValueChange(Math.min(max, Math.max(1, next)));
  }

  return (
    <div
      ref={list}
      role="listbox"
      aria-label={unit}
      aria-activedescendant={`${id}-${value}`}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onScroll={(event) => {
        const index = Math.round(event.currentTarget.scrollTop / WHEEL_ROW_HEIGHT);
        const next = Math.min(max, Math.max(1, index + 1));
        if (next !== value) onValueChange(next);
      }}
      className="relative h-full min-h-0 min-w-0 snap-y snap-mandatory overflow-y-auto overscroll-contain rounded-lg py-[48px] text-center outline-none select-none [scrollbar-width:none] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset [&::-webkit-scrollbar]:hidden"
    >
      {Array.from({ length: max }, (_, index) => {
        const option = index + 1;
        return (
          <div
            key={option}
            id={`${id}-${option}`}
            role="option"
            aria-selected={value === option}
            style={WHEEL_ROW_STYLE}
            onClick={() => onValueChange(option)}
            className="grid cursor-pointer snap-center place-items-center text-sm whitespace-nowrap text-[#a1a1aa] aria-selected:text-base aria-selected:font-bold aria-selected:text-[#18181b] dark:aria-selected:text-foreground"
          >
            {option}
            {unit}
          </div>
        );
      })}
    </div>
  );
}

export function DateWheelField({ label, value, onValueChange }: DateWheelFieldProps) {
  const id = useId();
  const field = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [today, setToday] = useState<CalendarDate>();
  const [internalValue, setInternalValue] = useState<CalendarDate>();
  const inputValue = value === undefined ? internalValue : value;
  const selected =
    inputValue && isValidCalendarDate(inputValue.year, inputValue.month, inputValue.day)
      ? inputValue
      : undefined;
  const wheelValue = today && limitToToday(selected ?? today, today);
  const display = wheelValue ?? selected;
  const isOpen = today !== undefined;

  useEffect(() => {
    if (!isOpen) return;

    function handlePointerDown(event: PointerEvent) {
      if (event.target instanceof Node && !field.current?.contains(event.target)) {
        setToday(undefined);
      }
    }

    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [isOpen]);

  function toggleWheel() {
    if (isOpen) {
      setToday(undefined);
      return;
    }

    const now = new Date();
    setToday({ year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() });
  }

  function selectDate(date: CalendarDate) {
    if (!today) return;

    const next = limitToToday(date, today);
    if (value === undefined) setInternalValue(next);
    onValueChange?.(next);
  }

  return (
    <div
      ref={field}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
          setToday(undefined);
        }
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && isOpen) {
          event.preventDefault();
          setToday(undefined);
          trigger.current?.focus();
        }
      }}
      className="grid min-w-0 gap-1.5"
    >
      <label
        id={`${id}-label`}
        htmlFor={id}
        className="text-[13px] leading-[17px] font-bold text-[#52525b] dark:text-muted-foreground"
      >
        {label}
      </label>
      <button
        ref={trigger}
        id={id}
        type="button"
        aria-labelledby={`${id}-label ${id}-value`}
        aria-expanded={isOpen}
        aria-controls={isOpen ? `${id}-wheel` : undefined}
        onClick={toggleWheel}
        className={cn(
          'h-12 w-full cursor-pointer rounded-lg border-[1.5px] border-[#d4d4d8] bg-background px-4 text-start text-[15px] outline-none focus-visible:ring-2 focus-visible:ring-ring dark:border-input',
          display ? 'text-[#18181b] dark:text-foreground' : 'text-[#a1a1aa]',
        )}
      >
        <span id={`${id}-value`}>{display ? formatDate(display) : 'YYYY. MM. DD'}</span>
      </button>
      {today && wheelValue && (
        <div
          id={`${id}-wheel`}
          role="group"
          aria-label={`${label} 날짜 선택`}
          className="relative grid h-[138px] grid-cols-3 overflow-hidden rounded-[10px] border border-[#e4e4e7] bg-[#fafafa] px-4 font-[family-name:var(--font-noto,var(--font-sans))] before:pointer-events-none before:absolute before:inset-x-[7px] before:top-1/2 before:h-[34px] before:-translate-y-1/2 before:rounded-lg before:bg-[#e4e4e7] dark:border-input dark:bg-card dark:before:bg-muted"
        >
          <DateWheelColumn
            unit="년"
            value={wheelValue.year}
            max={today.year}
            onValueChange={(year) => selectDate({ ...wheelValue, year })}
          />
          <DateWheelColumn
            unit="월"
            value={wheelValue.month}
            max={getLastMonth(wheelValue.year, today)}
            onValueChange={(month) => selectDate({ ...wheelValue, month })}
          />
          <DateWheelColumn
            unit="일"
            value={wheelValue.day}
            max={getLastDay(wheelValue.year, wheelValue.month, today)}
            onValueChange={(day) => selectDate({ ...wheelValue, day })}
          />
        </div>
      )}
    </div>
  );
}
