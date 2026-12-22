import type { CSSProperties } from 'react';
import type { Stat } from '@/core/entities';
import { useLocale } from '@/presentation/providers/LocaleProvider';
import { useInView } from '@/presentation/hooks/useInView';
import { useCountUp } from '@/presentation/hooks/useCountUp';
import { Button } from '@/presentation/components/ui/Button';
import { SmartImage } from '@/presentation/components/ui/SmartImage';
import { Icon } from '@/presentation/components/ui/Icon';
import { cx } from '@/presentation/utils/cx';
import styles from './Hero.module.css';

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;

export function Hero() {
  const { content } = useLocale();
  const { hero } = content;

  return (
    <section id="home" className={styles.hero} data-theme="dark">
      <div className={styles.backdrop} aria-hidden="true">
        <SmartImage photo={hero.image} className={styles.photo} eager />
        <div className={styles.overlay} />
        <div className={styles.grid} />
        <div className={styles.glow} />
      </div>

      <div className={styles.inner}>
        <span className={cx(styles.eyebrow, styles.enter)} style={delay(0)}>
          <span className={styles.pulse} />
          {hero.eyebrow}
        </span>

        <h1 className={cx(styles.title, styles.enter)} style={delay(100)}>
          {hero.titleStart} <span className="gradient-text">{hero.titleHighlight}</span> {hero.titleEnd}
        </h1>

        <p className={cx(styles.description, styles.enter)} style={delay(200)}>
          {hero.description}
        </p>

        <div className={cx(styles.ctas, styles.enter)} style={delay(300)}>
          <Button href="#contact" size="lg" icon="arrow">
            {hero.primaryCta}
          </Button>
          <Button href="#services" size="lg" variant="ghost">
            {hero.secondaryCta}
          </Button>
        </div>

        <ul className={cx(styles.stats, styles.enter)} style={delay(450)}>
          {hero.stats.map((stat) => (
            <StatItem key={stat.label} stat={stat} />
          ))}
        </ul>

        <a href="#about" className={cx(styles.scroll, styles.enter)} style={delay(600)}>
          <span>{content.common.scroll}</span>
          <Icon name="chevronUp" size={16} className={styles.scrollIcon} />
        </a>
      </div>
    </section>
  );
}

function StatItem({ stat }: { stat: Stat }) {
  const { ref, inView } = useInView<HTMLLIElement>();
  const value = useCountUp(stat.value, inView);
  return (
    <li ref={ref} className={styles.stat}>
      <strong className={cx(styles.statValue, 'ltr-nums')}>
        {stat.prefix && <span className={styles.affix}>{stat.prefix}</span>}
        {value.toLocaleString('en-US')}
        {stat.suffix && <span className={styles.affix}>{stat.suffix}</span>}
      </strong>
      <span className={styles.statLabel}>{stat.label}</span>
    </li>
  );
}
