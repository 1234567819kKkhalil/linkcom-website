import type { ReactNode } from 'react';
import type { SectionId } from '@/core/entities';
import { cx } from '@/presentation/utils/cx';
import { Reveal } from './Reveal';
import styles from './Section.module.css';

interface SectionProps {
  id?: SectionId;
  children: ReactNode;
  className?: string;
  tone?: 'base' | 'elevated';
}

export function Section({ id, children, className, tone = 'base' }: SectionProps) {
  return (
    <section id={id} className={cx(styles.section, tone === 'elevated' && styles.elevated, className)}>
      <div className={styles.container}>{children}</div>
    </section>
  );
}

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx(styles.container, className)}>{children}</div>;
}

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'center' | 'start';
}

export function SectionHeading({ eyebrow, title, description, align = 'center' }: SectionHeadingProps) {
  return (
    <header className={cx(styles.heading, align === 'start' && styles.start)}>
      <Reveal>
        <span className={styles.eyebrow}>
          <span className={styles.dot} />
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={80}>
        <h2 className={styles.title}>{title}</h2>
      </Reveal>
      {description && (
        <Reveal delay={160}>
          <p className={styles.description}>{description}</p>
        </Reveal>
      )}
    </header>
  );
}
