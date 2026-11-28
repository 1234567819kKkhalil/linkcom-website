import { useLocale } from '@/presentation/providers/LocaleProvider';
import { useScrollState } from '@/presentation/hooks/useScroll';
import { Icon } from '@/presentation/components/ui/Icon';
import { cx } from '@/presentation/utils/cx';
import styles from './FloatingActions.module.css';

export function FloatingActions() {
  const { content, company } = useLocale();
  const { pastHero } = useScrollState();

  return (
    <div className={styles.wrap}>
      <a
        href="#home"
        className={cx(styles.top, pastHero && styles.visible)}
        aria-label={content.common.backToTop}
        tabIndex={pastHero ? 0 : -1}
      >
        <Icon name="chevronUp" size={20} />
      </a>
      <a
        href={`https://wa.me/${company.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.whatsapp}
        aria-label={content.common.whatsapp}
      >
        <Icon name="whatsapp" size={28} />
      </a>
    </div>
  );
}
