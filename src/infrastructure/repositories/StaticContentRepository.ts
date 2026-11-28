import type { CompanyProfile, Locale, SiteContent } from '@/core/entities';
import type { ContentRepository } from '@/core/ports';
import { ar } from '../content/ar';
import { en } from '../content/en';
import { companyProfile } from '../content/company';

const dictionaries: Record<Locale, SiteContent> = { ar, en };

/** Content bundled with the app. Replace with a CmsContentRepository later — same interface. */
export class StaticContentRepository implements ContentRepository {
  getContent(locale: Locale): SiteContent {
    return dictionaries[locale];
  }

  getCompanyProfile(): CompanyProfile {
    return companyProfile;
  }
}
