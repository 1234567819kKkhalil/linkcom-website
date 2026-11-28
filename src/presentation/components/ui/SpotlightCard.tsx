import { useCallback, type PointerEvent, type ReactNode } from 'react';
import { cx } from '@/presentation/utils/cx';
import styles from './SpotlightCard.module.css';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
}

/** Card with a gradient border and a soft light that follows the pointer. */
export function SpotlightCard({ children, className }: SpotlightCardProps) {
  const onPointerMove = useCallback((e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  }, []);

  return (
    <div className={cx(styles.card, className)} onPointerMove={onPointerMove}>
      {children}
    </div>
  );
}
