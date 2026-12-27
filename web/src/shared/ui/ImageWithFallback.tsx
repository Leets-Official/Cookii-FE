import { useState, type ReactNode } from 'react';

interface ImageWithFallbackProps {
  src?: string;
  alt: string;
  className?: string;
  fallback: ReactNode;
}

function ImageWithLoadState({ src, alt, className, fallback }: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) return fallback;

  return <img src={src} alt={alt} className={className} onError={() => setHasError(true)} />;
}

export function ImageWithFallback(props: ImageWithFallbackProps) {
  return <ImageWithLoadState key={props.src} {...props} />;
}
