import { cn } from '@/shared/lib/utils';

interface QuestionListItemProps {
  question: string;
  order: number;
  date: string;
  status: string;
  className?: string;
}

export function QuestionListItem({
  question,
  order,
  date,
  status,
  className,
}: QuestionListItemProps) {
  return (
    <div
      className={cn(
        'flex min-h-18 w-full flex-col gap-[4.5px] border-b pt-[13px] pb-4 font-noto',
        className,
      )}
    >
      <p className="text-sm leading-5 font-bold break-keep text-foreground">{question}</p>
      <p className="text-xs leading-4 text-muted-foreground">
        #{order}번째 · {date} · {status}
      </p>
    </div>
  );
}
