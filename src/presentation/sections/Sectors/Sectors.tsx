import { useLocale } from '@/presentation/providers/LocaleProvider';
import { Section, SectionHeading } from '@/presentation/components/ui/Section';
import { Reveal } from '@/presentation/components/ui/Reveal';
import { SpotlightCard } from '@/presentation/components/ui/SpotlightCard';
import { Icon } from '@/presentation/components/ui/Icon';
import styles from './Sectors.module.css';

export function Sectors() {
  const { content } = useLocale();
  const { sectors } = content;

  return (
    <Section id="sectors" tone="elevated">
      <SectionHeading eyebrow={sectors.eyebrow} title={sectors.title} description={sectors.description} />
      <div className={styles.grid}>
        {sectors.items.map((sector, i) => (
          <Reveal key={sector.title} delay={(i % 3) * 90} className={styles.cell}>
            <SpotlightCard className={styles.card}>
              <span className={styles.icon}>
                <Icon name={sector.icon} size={26} />
              </span>
              <h3>{sector.title}</h3>
              <p>{sector.description}</p>
              <ul className={styles.tags}>
                {sector.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
