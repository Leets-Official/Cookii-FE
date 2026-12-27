import placeholder from '@/shared/assets/ui/media_placeholder.svg';
import { cn } from '@/shared/lib/utils';

interface MediaThumbProps {
  src?: string;
  alt?: string;
  className?: string;
}

export function MediaThumb({ src, alt = '', className }: MediaThumbProps) {
  return (
    <span className={cn('block aspect-square w-[108px] max-w-full', className)}>
      {src ? (
        <img src={src} alt={alt} className="block size-full rounded-lg object-cover" />
      ) : (
        <img src={placeholder} alt={alt} width="108" height="108" className="block" />
      )}
    </span>
  );
}
