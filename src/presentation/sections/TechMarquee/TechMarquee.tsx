import type { CSSProperties } from 'react';
import type { TechItem } from '@/core/entities';
import { useLocale } from '@/presentation/providers/LocaleProvider';
import { TechLogo, techBrandColor } from '@/presentation/components/ui/TechLogo';
import { cx } from '@/presentation/utils/cx';
import styles from './TechMarquee.module.css';

export function TechMarquee() {
  const { content } = useLocale();
  const items = content.tech.items;
  const half = Math.ceil(items.length / 2);
  const rows = [items.slice(0, half), items.slice(half)];

  return (
    <section className={styles.wrap} aria-label={content.tech.title}>
      <div className={styles.head}>
        <span className={styles.line} aria-hidden="true" />
        <p className={styles.title}>{content.tech.title}</p>
        <span className={styles.line} aria-hidden="true" />
      </div>

      <div className={styles.rows}>
        {rows.map((row, r) => (
          <MarqueeRow key={r} items={row} reverse={r === 1} />
        ))}
      </div>
    </section>
  );
}

function MarqueeRow({ items, reverse }: { items: readonly TechItem[]; reverse: boolean }) {
  // Repeat the row so one track is always wider than the screen (no gap at the edge).
  const filled = [...items, ...items];
  return (
    <div className={styles.viewport} dir="ltr">
      {[0, 1].map((copy) => (
        <ul key={copy} className={cx(styles.track, reverse && styles.reverse)} aria-hidden={copy === 1}>
          {filled.map((item, i) => {
            const brand = techBrandColor(item.id);
            return (
              <li key={`${item.id}-${i}`} className={styles.item} style={brand ? ({ '--brand': brand } as CSSProperties) : undefined}>
                <span className={styles.logo}>
                  <TechLogo id={item.id} size={22} />
                </span>
                <span className={styles.label}>{item.label}</span>
              </li>
            );
          })}
        </ul>
      ))}
    </div>
  );
}
