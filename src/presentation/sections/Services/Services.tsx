import { useLocale } from '@/presentation/providers/LocaleProvider';
import { Section, SectionHeading } from '@/presentation/components/ui/Section';
import { Reveal } from '@/presentation/components/ui/Reveal';
import { SmartImage } from '@/presentation/components/ui/SmartImage';
import { Icon } from '@/presentation/components/ui/Icon';
import { serviceIntent } from '@/presentation/state/serviceIntent';
import { cx } from '@/presentation/utils/cx';
import styles from './Services.module.css';

/** Compact service cards: small photo, icon, title, two-line summary, CTA. */
export function Services() {
  const { content } = useLocale();
  const { services } = content;

  return (
    <Section id="services" tone="elevated">
      <SectionHeading eyebrow={services.eyebrow} title={services.title} description={services.description} />

      <ul className={styles.grid}>
        {services.items.map((service, i) => (
          <Reveal as="li" key={service.id} delay={i * 70} className={styles.cell}>
            <a href="#contact" className={styles.card} onClick={() => serviceIntent.set(service.id)}>
              <span className={styles.media}>
                <SmartImage photo={service.image} className={styles.photo} />
                <span className={cx(styles.index, 'ltr-nums')}>{String(i + 1).padStart(2, '0')}</span>
              </span>

              <span className={styles.body}>
                <span className={styles.icon}>
                  <Icon name={service.icon} size={20} />
                </span>
                <span className={styles.title}>{service.title}</span>
                <span className={styles.description}>{service.description}</span>
                <span className={styles.link}>
                  {services.cardCta}
                  <Icon name="arrow" size={15} />
                </span>
              </span>
            </a>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
