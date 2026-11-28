import { useState } from 'react';
import type { Photo } from '@/core/entities';
import { cx } from '@/presentation/utils/cx';
import styles from './SmartImage.module.css';

interface SmartImageProps {
  photo: Photo;
  className?: string;
  /** Above-the-fold images should load eagerly. */
  eager?: boolean;
}

/**
 * Lazy-loaded photo with a fade-in and a branded gradient fallback,
 * so a slow or blocked image never leaves a broken box.
 */
export function SmartImage({ photo, className, eager }: SmartImageProps) {
  const [state, setState] = useState<'loading' | 'loaded' | 'error'>('loading');

  return (
    <span className={cx(styles.frame, className)} data-state={state}>
      {state !== 'error' && (
        <img
          src={photo.src}
          alt={photo.alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={() => setState('loaded')}
          onError={() => setState('error')}
          className={styles.img}
        />
      )}
    </span>
  );
}
