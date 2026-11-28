import type { CSSProperties } from 'react';
import { useLocale } from '@/presentation/providers/LocaleProvider';
import { useInView } from '@/presentation/hooks/useInView';
import { Section, SectionHeading } from '@/presentation/components/ui/Section';
import { Icon } from '@/presentation/components/ui/Icon';
import { cx } from '@/presentation/utils/cx';
import styles from './Process.module.css';

export function Process() {
  const { content } = useLocale();
  const { process } = content;
  const { ref, inView } = useInView<HTMLOListElement>({ threshold: 0.25 });

  return (
    <Section id="process">
      <SectionHeading eyebrow={process.eyebrow} title={process.title} description={process.description} />

      <ol ref={ref} className={cx(styles.timeline, inView && styles.active)}>
        <span className={styles.track} aria-hidden="true">
          <span className={styles.fill} />
        </span>
        {process.steps.map((step, i) => (
          <li key={step.title} className={styles.step} style={{ '--i': i } as CSSProperties}>
            <span className={styles.node}>
              <Icon name={step.icon} size={24} />
              <span className={cx(styles.num, 'ltr-nums')}>{i + 1}</span>
            </span>
            <h3 className={styles.title}>{step.title}</h3>
            <p className={styles.description}>{step.description}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
