import { cn } from '@/shared/lib/utils';

interface QuestionHomeCardProps {
  question: string;
  className?: string;
}

export function QuestionHomeCard({ question, className }: QuestionHomeCardProps) {
  return (
    <div
      className={cn(
        'flex min-h-21 w-full items-center justify-center rounded-[12.5px] border border-input bg-card px-4 pt-3 pb-[14.5px] text-center font-noto text-sm leading-5 font-bold break-keep whitespace-pre-line text-card-foreground',
        className,
      )}
    >
      {question}
    </div>
  );
}
