import type { Locale, Theme } from '@/core/entities';
import type { PreferenceStore } from '@/core/ports';

const LOCALE_KEY = 'linkcom.locale';
const THEME_KEY = 'linkcom.theme';
const isLocale = (value: unknown): value is Locale => value === 'ar' || value === 'en';
const isTheme = (value: unknown): value is Theme => value === 'light' || value === 'dark';

/** localStorage can be unavailable (private mode, sandboxed iframes) — never let that crash the app. */
export class LocalPreferenceStore implements PreferenceStore {
  getLocale(): Locale | null {
    const value = this.read(LOCALE_KEY);
    return isLocale(value) ? value : null;
  }

  setLocale(locale: Locale): void {
    this.write(LOCALE_KEY, locale);
  }

  getTheme(): Theme | null {
    const value = this.read(THEME_KEY);
    return isTheme(value) ? value : null;
  }

  setTheme(theme: Theme): void {
    this.write(THEME_KEY, theme);
  }

  private read(key: string): string | null {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  private write(key: string, value: string): void {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      /* ignore */
    }
  }
}
