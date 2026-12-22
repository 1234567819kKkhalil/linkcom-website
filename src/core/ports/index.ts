import type { CompanyProfile, ContactRequest, Locale, SiteContent, Theme } from '../entities';

/**
 * Ports (interfaces) — the domain declares what it needs; infrastructure provides it.
 * Swap a static file for a CMS or REST API without touching a single UI component.
 */
export interface ContentRepository {
  getContent(locale: Locale): SiteContent;
  getCompanyProfile(): CompanyProfile;
}

export type ContactResult = { readonly ok: true } | { readonly ok: false; readonly reason: string };

export interface ContactGateway {
  send(request: ContactRequest, content: SiteContent): Promise<ContactResult>;
}

export interface PreferenceStore {
  getLocale(): Locale | null;
  setLocale(locale: Locale): void;
  getTheme(): Theme | null;
  setTheme(theme: Theme): void;
}
