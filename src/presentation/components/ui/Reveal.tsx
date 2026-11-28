import type { CSSProperties, ElementType, ReactNode } from 'react';
import { useInView } from '@/presentation/hooks/useInView';
import { cx } from '@/presentation/utils/cx';
import styles from './Reveal.module.css';

interface RevealProps {
  children: ReactNode;
  as?: ElementType;
  delay?: number;
  variant?: 'up' | 'fade' | 'scale';
  className?: string;
}

/** Scroll-triggered entrance animation. Pure CSS transition, respects reduced motion. */
export function Reveal({ children, as: Tag = 'div', delay = 0, variant = 'up', className }: RevealProps) {
  const { ref, inView } = useInView<HTMLElement>();
  return (
    <Tag
      ref={ref}
      className={cx(styles.reveal, styles[variant], inView && styles.visible, className)}
      style={{ '--reveal-delay': `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}
