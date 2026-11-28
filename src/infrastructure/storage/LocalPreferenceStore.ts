import type { Locale } from '@/core/entities';
import type { PreferenceStore } from '@/core/ports';

const KEY = 'linkcom.locale';
const isLocale = (value: unknown): value is Locale => value === 'ar' || value === 'en';

/** localStorage can be unavailable (private mode, sandboxed iframes) — never let that crash the app. */
export class LocalPreferenceStore implements PreferenceStore {
  getLocale(): Locale | null {
    try {
      const value = window.localStorage.getItem(KEY);
      return isLocale(value) ? value : null;
    } catch {
      return null;
    }
  }

  setLocale(locale: Locale): void {
    try {
      window.localStorage.setItem(KEY, locale);
    } catch {
      /* ignore */
    }
  }
}
