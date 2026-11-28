import { useLocale } from '@/presentation/providers/LocaleProvider';
import { TechLogo } from '@/presentation/components/ui/TechLogo';
import styles from './TechMarquee.module.css';

export function TechMarquee() {
  const { content } = useLocale();
  const items = content.tech.items;

  return (
    <section className={styles.wrap} aria-label={content.tech.title}>
      <p className={styles.title}>{content.tech.title}</p>
      <div className={styles.viewport} dir="ltr">
        {[0, 1].map((copy) => (
          <ul key={copy} className={styles.track} aria-hidden={copy === 1}>
            {items.map((item) => (
              <li key={item.id} className={styles.item}>
                <TechLogo id={item.id} size={20} className={styles.logo} />
                {item.label}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
