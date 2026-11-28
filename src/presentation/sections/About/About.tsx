import { useLocale } from '@/presentation/providers/LocaleProvider';
import { Section, SectionHeading } from '@/presentation/components/ui/Section';
import { Reveal } from '@/presentation/components/ui/Reveal';
import { Icon } from '@/presentation/components/ui/Icon';
import { SmartImage } from '@/presentation/components/ui/SmartImage';
import styles from './About.module.css';

export function About() {
  const { content, company, locale } = useLocale();
  const { about } = content;

  return (
    <Section id="about">
      <div className={styles.layout}>
        <Reveal variant="scale" className={styles.media}>
          <div className={styles.panel}>
            <SmartImage photo={about.image} className={styles.photo} />
            <div className={styles.shade} aria-hidden="true" />
            <div className={styles.brandChip}>
              <img src="/brand/icon.png" alt="" width={40} height={40} />
              <img src="/brand/wordmark-light.png" alt={company.name[locale]} width={100} height={36} />
            </div>
            <div className={styles.year}>
              <span className="ltr-nums">{company.foundedYear}</span>
              <small>{about.foundedLabel}</small>
            </div>
          </div>
        </Reveal>

        <div className={styles.copy}>
          <SectionHeading align="start" eyebrow={about.eyebrow} title={about.title} description={about.description} />
          <ul className={styles.highlights}>
            {about.highlights.map((item, i) => (
              <Reveal as="li" key={item} delay={i * 70} className={styles.highlight}>
                <span className={styles.check}>
                  <Icon name="check" size={15} strokeWidth={2.4} />
                </span>
                {item}
              </Reveal>
            ))}
          </ul>
        </div>
      </div>

      <div className={styles.pillars}>
        {about.pillars.map((pillar, i) => (
          <Reveal key={pillar.title} delay={i * 100} className={styles.pillar}>
            <span className={styles.pillarIcon}>
              <Icon name={pillar.icon} size={24} />
            </span>
            <h3>{pillar.title}</h3>
            <p>{pillar.description}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
