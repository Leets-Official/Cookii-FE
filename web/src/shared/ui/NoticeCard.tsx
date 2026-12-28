import { cn } from '@/shared/lib/utils';

interface NoticeCardProps {
  items: readonly string[];
  className?: string;
}

export function NoticeCard({ items, className }: NoticeCardProps) {
  return (
    <ul
      className={cn(
        'min-h-[148px] list-disc space-y-3 rounded-[14px] border border-zinc-300 bg-card py-[18px] ps-6 pe-4 font-[family-name:var(--font-noto,var(--font-sans))] text-[13px] leading-[18px] wrap-break-word text-[color:var(--subtle-foreground,#52525b)] dark:border-input dark:text-muted-foreground',
        className,
      )}
    >
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}
