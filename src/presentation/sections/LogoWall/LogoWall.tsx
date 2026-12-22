import type { BrandLogo } from '@/core/entities';
import { useLocale } from '@/presentation/providers/LocaleProvider';
import { Section, SectionHeading } from '@/presentation/components/ui/Section';
import { Reveal } from '@/presentation/components/ui/Reveal';
import { cx } from '@/presentation/utils/cx';
import styles from './LogoWall.module.css';

interface LogoGridProps {
  items: readonly BrandLogo[];
  variant: 'clients' | 'partners';
}

function LogoGrid({ items, variant }: LogoGridProps) {
  return (
    <ul className={cx(styles.grid, styles[variant])}>
      {items.map((item, i) => {
        const tile = <img src={item.logo} alt={item.name} loading="lazy" decoding="async" className={styles.logo} />;
        return (
          <Reveal as="li" key={item.name} delay={(i % 8) * 50} className={styles.cell}>
            {item.url ? (
              <a href={item.url} target="_blank" rel="noopener noreferrer" className={styles.tile} title={item.name}>
                {tile}
              </a>
            ) : (
              <span className={styles.tile} title={item.name}>
                {tile}
              </span>
            )}
          </Reveal>
        );
      })}
    </ul>
  );
}

/** "Our clients" — hidden until real client logos are added in infrastructure/content/logos.ts */
export function Clients() {
  const { content } = useLocale();
  const { clients } = content;
  if (clients.items.length === 0) return null;

  return (
    <Section id="clients">
      <SectionHeading eyebrow={clients.eyebrow} title={clients.title} />
      <LogoGrid items={clients.items} variant="clients" />
    </Section>
  );
}

/** "Our partners" — hidden until real partner logos are added in infrastructure/content/logos.ts */
export function Partners() {
  const { content } = useLocale();
  const { partners } = content;
  if (partners.items.length === 0) return null;

  return (
    <Section id="partners" tone="elevated">
      <Reveal>
        <h2 className={styles.partnersTitle}>{partners.title}</h2>
      </Reveal>
      <LogoGrid items={partners.items} variant="partners" />
    </Section>
  );
}
