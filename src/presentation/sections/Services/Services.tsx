import { useLocale } from '@/presentation/providers/LocaleProvider';
import { Section, SectionHeading } from '@/presentation/components/ui/Section';
import { Reveal } from '@/presentation/components/ui/Reveal';
import { SpotlightCard } from '@/presentation/components/ui/SpotlightCard';
import { SmartImage } from '@/presentation/components/ui/SmartImage';
import { Icon } from '@/presentation/components/ui/Icon';
import { serviceIntent } from '@/presentation/state/serviceIntent';
import { cx } from '@/presentation/utils/cx';
import styles from './Services.module.css';

export function Services() {
  const { content } = useLocale();
  const { services } = content;

  return (
    <Section id="services" tone="elevated">
      <SectionHeading eyebrow={services.eyebrow} title={services.title} description={services.description} />

      <div className={styles.grid}>
        {services.items.map((service, i) => (
          <Reveal key={service.id} delay={(i % 3) * 90} className={cx(styles.cell, i < 2 && styles.wide)}>
            <SpotlightCard className={styles.card}>
              <div className={styles.media}>
                <SmartImage photo={service.image} className={styles.photo} />
                <span className={cx(styles.index, 'ltr-nums')}>{String(i + 1).padStart(2, '0')}</span>
                <span className={styles.icon}>
                  <Icon name={service.icon} size={24} />
                </span>
              </div>

              <div className={styles.body}>
                <h3 className={styles.title}>{service.title}</h3>
                <p className={styles.description}>{service.description}</p>

                <ul className={styles.features}>
                  {service.features.map((feature) => (
                    <li key={feature}>
                      <Icon name="check" size={15} strokeWidth={2.4} />
                      {feature}
                    </li>
                  ))}
                </ul>

                <a href="#contact" className={styles.link} onClick={() => serviceIntent.set(service.id)}>
                  {services.cardCta}
                  <Icon name="arrow" size={17} />
                </a>
              </div>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
