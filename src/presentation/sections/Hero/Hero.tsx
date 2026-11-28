import type { CSSProperties } from 'react';
import type { Stat } from '@/core/entities';
import { useLocale } from '@/presentation/providers/LocaleProvider';
import { useInView } from '@/presentation/hooks/useInView';
import { useCountUp } from '@/presentation/hooks/useCountUp';
import { Button } from '@/presentation/components/ui/Button';
import { Icon } from '@/presentation/components/ui/Icon';
import { cx } from '@/presentation/utils/cx';
import styles from './Hero.module.css';

export function Hero() {
  const { content } = useLocale();
  const { hero } = content;

  return (
    <section id="home" className={styles.hero}>
      <div className={styles.backdrop} aria-hidden="true">
        <div className={styles.grid} />
        <div className={cx(styles.orb, styles.orbA)} />
        <div className={cx(styles.orb, styles.orbB)} />
      </div>

      <div className={styles.inner}>
        <div className={styles.copy}>
          <span className={cx(styles.eyebrow, styles.enter)} style={{ '--d': '0ms' } as CSSProperties}>
            <span className={styles.pulse} />
            {hero.eyebrow}
          </span>

          <h1 className={cx(styles.title, styles.enter)} style={{ '--d': '100ms' } as CSSProperties}>
            {hero.titleStart} <span className="gradient-text">{hero.titleHighlight}</span> {hero.titleEnd}
          </h1>

          <p className={cx(styles.description, styles.enter)} style={{ '--d': '200ms' } as CSSProperties}>
            {hero.description}
          </p>

          <div className={cx(styles.ctas, styles.enter)} style={{ '--d': '300ms' } as CSSProperties}>
            <Button href="#contact" size="lg" icon="arrow">
              {hero.primaryCta}
            </Button>
            <Button href="#services" size="lg" variant="ghost">
              {hero.secondaryCta}
            </Button>
          </div>
        </div>

        <HeroVisual />
      </div>

      <div className={styles.inner}>
        <ul className={cx(styles.stats, styles.enter)} style={{ '--d': '450ms' } as CSSProperties}>
          {hero.stats.map((stat) => (
            <StatItem key={stat.label} stat={stat} />
          ))}
        </ul>
      </div>

      <a href="#about" className={styles.scroll} aria-label={content.common.scroll}>
        <span className={styles.mouse}>
          <span />
        </span>
        <span>{content.common.scroll}</span>
      </a>
    </section>
  );
}

function StatItem({ stat }: { stat: Stat }) {
  const { ref, inView } = useInView<HTMLLIElement>();
  const value = useCountUp(stat.value, inView);
  return (
    <li ref={ref} className={styles.stat}>
      <strong className={cx(styles.statValue, 'ltr-nums')}>
        {stat.prefix}
        {value}
        {stat.suffix}
      </strong>
      <span className={styles.statLabel}>{stat.label}</span>
    </li>
  );
}

function HeroVisual() {
  const { content } = useLocale();
  const positions = [styles.badgeTop, styles.badgeMid, styles.badgeBottom];

  return (
    <div className={styles.visual} aria-hidden="true">
      <div className={styles.halo} />
      <div className={cx(styles.ring, styles.ring1)}>
        <span className={styles.satellite} />
      </div>
      <div className={cx(styles.ring, styles.ring2)}>
        <span className={styles.satellite} />
      </div>
      <div className={cx(styles.ring, styles.ring3)} />

      <div className={styles.core}>
        <img src="/brand/mark-light.png" alt="" width={189} height={219} className={styles.mark} />
      </div>

      {content.hero.badges.map((badge, i) => (
        <div key={badge.title} className={cx(styles.badge, positions[i])} style={{ '--i': i } as CSSProperties}>
          <span className={styles.badgeIcon}>
            <Icon name={badge.icon} size={20} />
          </span>
          <span className={styles.badgeText}>
            <strong>{badge.title}</strong>
            <small>{badge.caption}</small>
          </span>
        </div>
      ))}

      <div className={styles.codeCard}>
        <span className={styles.dots}>
          <i />
          <i />
          <i />
        </span>
        <code dir="ltr">
          <b>const</b> growth = <em>linkcom</em>.build();
        </code>
      </div>
    </div>
  );
}
