import { useLocale } from '@/presentation/providers/LocaleProvider';
import { Logo } from '@/presentation/components/ui/Logo';
import { Icon } from '@/presentation/components/ui/Icon';
import { serviceIntent } from '@/presentation/state/serviceIntent';
import styles from './Footer.module.css';

export function Footer() {
  const { content, company, locale } = useLocale();
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer} data-theme="dark">
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.inner}>
        <div className={styles.brand}>
          <Logo label={company.name[locale]} />
          <p>{content.footer.about}</p>
          <ul className={styles.socials}>
            {company.socials.map((s) => (
              <li key={s.label}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                  <Icon name={s.icon} size={18} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav className={styles.col} aria-label={content.footer.quickLinks}>
          <h3>{content.footer.quickLinks}</h3>
          <ul>
            {content.nav.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`}>{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <nav className={styles.col} aria-label={content.footer.services}>
          <h3>{content.footer.services}</h3>
          <ul>
            {content.services.items.map((s) => (
              <li key={s.id}>
                <a href="#contact" onClick={() => serviceIntent.set(s.id)}>
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.col}>
          <h3>{content.footer.contact}</h3>
          <ul className={styles.contact}>
            <li>
              <Icon name="phone" size={17} />
              <a href={`tel:${company.phone}`} className="ltr-nums">
                {company.phoneDisplay}
              </a>
            </li>
            <li>
              <Icon name="mail" size={17} />
              <a href={`mailto:${company.email}`}>{company.email}</a>
            </li>
            <li>
              <Icon name="pin" size={17} />
              <span>{company.address[locale]}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className={styles.bottom}>
        <p>
          © <span className="ltr-nums">{year}</span> {company.name[locale]} — {content.footer.rights}
        </p>
      </div>
    </footer>
  );
}
