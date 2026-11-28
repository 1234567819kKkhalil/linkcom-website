import { cx } from '@/presentation/utils/cx';
import styles from './Logo.module.css';

interface LogoProps {
  className?: string;
  label: string;
  compact?: boolean;
}

/** Brand lock-up: leaf icon + bilingual wordmark (light variant for dark surfaces). */
export function Logo({ className, label, compact }: LogoProps) {
  return (
    <span className={cx(styles.logo, className)}>
      <img src="/brand/icon.png" alt="" width={44} height={44} className={styles.icon} />
      {!compact && <img src="/brand/wordmark-light.png" alt={label} width={111} height={40} className={styles.wordmark} />}
      {compact && <span className="visually-hidden">{label}</span>}
    </span>
  );
}
