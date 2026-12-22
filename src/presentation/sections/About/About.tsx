import { useLocale } from '@/presentation/providers/LocaleProvider';
import { Section, SectionHeading } from '@/presentation/components/ui/Section';
import { Reveal } from '@/presentation/components/ui/Reveal';
import { Icon } from '@/presentation/components/ui/Icon';
import { SmartImage } from '@/presentation/components/ui/SmartImage';
import { cx } from '@/presentation/utils/cx';
import type { IconName } from '@/core/entities';
import styles from './About.module.css';

/** Decorative icons for the value chips, in order. */
const VALUE_ICONS: readonly IconName[] = ['sparkles', 'clock', 'eye', 'zap', 'target', 'users'];

export function About() {
  const { content, company } = useLocale();
  const { about } = content;
  const [vision, ...pillars] = about.pillars;

  return (
    <Section id="about" className={styles.section}>
      <div className={styles.layout}>
        {/* Text side (right in Arabic) */}
        <div className={styles.copy}>
          <SectionHeading align="start" eyebrow={about.eyebrow} title={about.title} description={about.description} />
          <Reveal delay={200}>
            <p className={styles.secondary}>{about.secondary}</p>
          </Reveal>
          <Reveal delay={280}>
            <blockquote className={styles.quote}>{about.quote}</blockquote>
          </Reveal>
        </div>

        {/* Framed photo with an overlapping "vision" card */}
        <Reveal variant="scale" className={styles.media}>
          <div className={styles.frame}>
            <SmartImage photo={about.image} className={styles.photo} />
            <div className={styles.year}>
              <span className="ltr-nums">{company.foundedYear}</span>
              <small>{about.foundedLabel}</small>
            </div>
          </div>

          {vision && (
            <div className={styles.visionCard}>
              <div className={styles.visionHead}>
                <img src="/brand/icon.png" alt="" width={44} height={44} />
                <span className={styles.visionIcon}>
                  <Icon name={vision.icon} size={20} />
                </span>
              </div>
              <h3>{vision.title}</h3>
              <p>{vision.description}</p>
            </div>
          )}
        </Reveal>
      </div>

      {pillars.length > 0 && (
        <div className={styles.pillars}>
          {pillars.map((pillar, i) => {
            const isFeatured = i === 0;
            return (
              <Reveal
                key={pillar.title}
                delay={i * 100}
                className={cx(styles.pillar, isFeatured ? styles.featured : styles.plain)}
              >
                <div className={styles.pillarHead}>
                  <span className={styles.pillarIcon}>
                    <Icon name={pillar.icon} size={22} />
                  </span>
                  <h3>{pillar.title}</h3>
                </div>
                <p className={styles.pillarText}>{pillar.description}</p>

                {pillar.points && isFeatured && (
                  <ul className={styles.points}>
                    {pillar.points.map((point) => (
                      <li key={point}>
                        <Icon name="check" size={15} strokeWidth={2.4} />
                        {point}
                      </li>
                    ))}
                  </ul>
                )}

                {pillar.points && !isFeatured && (
                  <ul className={styles.chips}>
                    {pillar.points.map((point, j) => (
                      <li key={point}>
                        <Icon name={VALUE_ICONS[j % VALUE_ICONS.length]!} size={16} />
                        {point}
                      </li>
                    ))}
                  </ul>
                )}
              </Reveal>
            );
          })}
        </div>
      )}
    </Section>
  );
}
