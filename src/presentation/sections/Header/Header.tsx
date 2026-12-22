import { useEffect, useMemo, useState } from 'react';
import type { Theme } from '@/core/entities';
import { useLocale } from '@/presentation/providers/LocaleProvider';
import { useTheme } from '@/presentation/providers/ThemeProvider';
import { useActiveSection, useLockBodyScroll, useScrollState } from '@/presentation/hooks/useScroll';
import { Logo } from '@/presentation/components/ui/Logo';
import { Button } from '@/presentation/components/ui/Button';
import { Icon } from '@/presentation/components/ui/Icon';
import { cx } from '@/presentation/utils/cx';
import styles from './Header.module.css';

interface ThemeToggleProps {
  theme: Theme;
  onToggle: () => void;
  labels: { themeToDark: string; themeToLight: string };
  withLabel?: boolean;
}

function ThemeToggle({ theme, onToggle, labels, withLabel }: ThemeToggleProps) {
  const label = theme === 'light' ? labels.themeToDark : labels.themeToLight;
  return (
    <button type="button" className={cx(styles.lang, !withLabel && styles.iconBtn)} onClick={onToggle} aria-label={label} title={label}>
      <Icon name={theme === 'light' ? 'moon' : 'sun'} size={17} />
      {withLabel && <span>{label}</span>}
    </button>
  );
}

export function Header() {
  const { content, company, locale, toggleLocale } = useLocale();
  const { theme, toggleTheme } = useTheme();
  const { scrolled, progress } = useScrollState();
  const ids = useMemo(() => content.nav.map((n) => n.id), [content.nav]);
  const active = useActiveSection(ids);
  const [open, setOpen] = useState(false);
  useLockBodyScroll(open);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
    {/* Over the dark hero the bar stays dark; once scrolled it follows the page theme. */}
    <header className={cx(styles.header, (scrolled || open) && styles.scrolled)} data-theme={scrolled || open ? theme : 'dark'}>
      <div className={styles.progress} style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
      <div className={styles.inner}>
        <a href="#home" className={styles.brand} onClick={close}>
          <Logo label={company.name[locale]} />
        </a>

        <nav className={styles.nav} aria-label="Main">
          <ul className={styles.links}>
            {content.nav.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={cx(styles.link, active === item.id && styles.active)}
                  aria-current={active === item.id ? 'true' : undefined}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <ThemeToggle theme={theme} onToggle={toggleTheme} labels={content.common} />
          <button type="button" className={styles.lang} onClick={toggleLocale} lang={locale === 'ar' ? 'en' : 'ar'}>
            <Icon name="globe" size={17} />
            <span>{content.common.switchLanguage}</span>
          </button>
          <Button href="#contact" size="sm" className={styles.cta}>
            {content.common.cta}
          </Button>
          <button
            type="button"
            className={styles.burger}
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? content.common.closeMenu : content.common.openMenu}
          >
            <Icon name={open ? 'close' : 'menu'} size={24} />
          </button>
        </div>
      </div>
    </header>

      {/* Rendered outside <header>: its backdrop-filter would otherwise trap this fixed layer. */}
      <div id="mobile-menu" className={cx(styles.drawer, open && styles.drawerOpen)} aria-hidden={!open}>
        <ul>
          {content.nav.map((item, i) => (
            <li key={item.id} style={{ transitionDelay: `${60 + i * 40}ms` }}>
              <a href={`#${item.id}`} onClick={close} className={cx(active === item.id && styles.active)}>
                {item.label}
                <Icon name="arrow" size={18} />
              </a>
            </li>
          ))}
        </ul>
        <div className={styles.drawerFooter}>
          <Button href="#contact" onClick={close} fullWidth size="lg" icon="arrow">
            {content.common.cta}
          </Button>
          <div className={styles.drawerRow}>
            <button type="button" className={styles.lang} onClick={toggleLocale}>
              <Icon name="globe" size={17} />
              <span>{content.common.switchLanguage}</span>
            </button>
            <ThemeToggle theme={theme} onToggle={toggleTheme} labels={content.common} withLabel />
          </div>
        </div>
      </div>
    </>
  );
}
