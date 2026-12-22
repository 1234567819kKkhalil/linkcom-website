/**
 * Domain entities — pure TypeScript, zero framework dependencies.
 * Every layer above (infrastructure, application, presentation) depends on these,
 * never the other way around.
 */

export type Locale = 'ar' | 'en';
export type Direction = 'rtl' | 'ltr';
export type Theme = 'light' | 'dark';

/** Keys of the icon set. Kept in the domain so content can reference icons without importing UI. */
export type IconName =
  | 'smartphone'
  | 'monitor'
  | 'layers'
  | 'share'
  | 'trending'
  | 'search'
  | 'pen'
  | 'code'
  | 'rocket'
  | 'lifebuoy'
  | 'shield'
  | 'zap'
  | 'users'
  | 'clock'
  | 'target'
  | 'eye'
  | 'heart'
  | 'store'
  | 'truck'
  | 'graduation'
  | 'health'
  | 'building'
  | 'utensils'
  | 'factory'
  | 'sparkles'
  | 'check'
  | 'arrow'
  | 'phone'
  | 'mail'
  | 'pin'
  | 'whatsapp'
  | 'instagram'
  | 'facebook'
  | 'linkedin'
  | 'x'
  | 'tiktok'
  | 'menu'
  | 'close'
  | 'chevronUp'
  | 'globe'
  | 'sun'
  | 'moon'
  | 'send';

export type SectionId =
  | 'home'
  | 'clients'
  | 'about'
  | 'services'
  | 'work'
  | 'process'
  | 'sectors'
  | 'why'
  | 'partners'
  | 'contact';

/** A photo with localized alt text. `src` may be a local path or a remote URL. */
export interface Photo {
  readonly src: string;
  readonly alt: string;
}

export type TechId =
  | 'reactNative'
  | 'flutter'
  | 'react'
  | 'nextjs'
  | 'nodejs'
  | 'laravel'
  | 'odoo'
  | 'firebase'
  | 'postgresql'
  | 'aws'
  | 'figma'
  | 'metaAds'
  | 'googleAds'
  | 'tiktokAds'
  | 'seo';

export interface TechItem {
  readonly id: TechId;
  readonly label: string;
}

/** A client or partner logo shown in a logo wall. */
export interface BrandLogo {
  readonly name: string;
  /** Path under /public, e.g. '/clients/acme.png' (transparent PNG or SVG works best). */
  readonly logo: string;
  readonly url?: string;
}

export type ProjectType = 'app' | 'web' | 'system';

export interface ProjectLinks {
  readonly appStore?: string;
  readonly googlePlay?: string;
  readonly website?: string;
}

/** A titled feature card in the project details. */
export interface ProjectHighlight {
  readonly title: string;
  readonly description: string;
}

/** A titled group of bullet points in the long project description. */
export interface ProjectSection {
  readonly title: string;
  readonly bullets: readonly string[];
}

export interface Project {
  readonly id: string;
  readonly type: ProjectType;
  readonly title: string;
  readonly client: string;
  readonly category: string;
  readonly summary: string;
  readonly description: string;
  readonly cover: Photo;
  /** Screenshots shown in the details gallery. */
  readonly gallery: readonly Photo[];
  /** Short feature list (used when no highlights are given). */
  readonly features: readonly string[];
  readonly highlights?: readonly ProjectHighlight[];
  readonly sections?: readonly ProjectSection[];
  /** Closing line shown at the end of the description. */
  readonly closing?: string;
  readonly tech: readonly TechId[];
  readonly links: ProjectLinks;
  readonly year: number;
}

export interface NavItem {
  readonly id: SectionId;
  readonly label: string;
}

export interface Stat {
  readonly value: number;
  readonly prefix?: string;
  readonly suffix?: string;
  readonly label: string;
}

export interface Service {
  readonly id: ServiceId;
  readonly icon: IconName;
  readonly title: string;
  readonly description: string;
  readonly features: readonly string[];
  readonly image: Photo;
}

export type ServiceId = 'apps' | 'web' | 'erp' | 'social' | 'marketing';

export interface ProcessStep {
  readonly icon: IconName;
  readonly title: string;
  readonly description: string;
}

export interface Pillar {
  readonly icon: IconName;
  readonly title: string;
  readonly description: string;
  /** Optional bullet points / value chips. */
  readonly points?: readonly string[];
}

export interface Sector {
  readonly icon: IconName;
  readonly title: string;
  readonly description: string;
  readonly tags: readonly string[];
}

/** Text content of the whole site for one locale. */
export interface SiteContent {
  readonly locale: Locale;
  readonly dir: Direction;
  readonly meta: { readonly title: string; readonly description: string };
  readonly nav: readonly NavItem[];
  readonly common: {
    readonly cta: string;
    readonly switchLanguage: string;
    readonly scroll: string;
    readonly backToTop: string;
    readonly openMenu: string;
    readonly closeMenu: string;
    readonly whatsapp: string;
    readonly skipToContent: string;
    readonly themeToDark: string;
    readonly themeToLight: string;
  };
  readonly hero: {
    readonly eyebrow: string;
    readonly titleStart: string;
    readonly titleHighlight: string;
    readonly titleEnd: string;
    readonly description: string;
    readonly primaryCta: string;
    readonly secondaryCta: string;
    readonly stats: readonly Stat[];
    readonly image: Photo;
  };
  readonly tech: { readonly title: string; readonly items: readonly TechItem[] };
  readonly about: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly secondary: string;
    readonly quote: string;
    readonly highlights: readonly string[];
    readonly foundedLabel: string;
    readonly image: Photo;
    readonly pillars: readonly Pillar[];
  };
  readonly services: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly items: readonly Service[];
    readonly cardCta: string;
  };
  readonly work: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly filters: Readonly<Record<'all' | ProjectType, string>>;
    readonly viewDetails: string;
    readonly close: string;
    readonly labels: {
      readonly client: string;
      readonly category: string;
      readonly year: string;
      readonly features: string;
      readonly tech: string;
      readonly visit: string;
      readonly downloadOn: string;
      readonly gallery: string;
      readonly about: string;
      readonly openImage: string;
      readonly getItOn: string;
      readonly empty: string;
    };
    readonly items: readonly Project[];
  };
  readonly clients: {
    readonly eyebrow: string;
    readonly title: string;
    readonly items: readonly BrandLogo[];
  };
  readonly partners: {
    readonly title: string;
    readonly items: readonly BrandLogo[];
  };
  readonly process: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly steps: readonly ProcessStep[];
  };
  readonly sectors: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly items: readonly Sector[];
  };
  readonly why: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly items: readonly Pillar[];
  };
  readonly ctaBand: {
    readonly title: string;
    readonly description: string;
    readonly primary: string;
    readonly secondary: string;
  };
  readonly contact: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly labels: {
      readonly phone: string;
      readonly email: string;
      readonly address: string;
      readonly hours: string;
    };
    readonly form: {
      readonly name: string;
      readonly namePlaceholder: string;
      readonly phone: string;
      readonly phonePlaceholder: string;
      readonly service: string;
      readonly servicePlaceholder: string;
      readonly message: string;
      readonly messagePlaceholder: string;
      readonly submit: string;
      readonly note: string;
      readonly success: string;
      readonly errors: {
        readonly name: string;
        readonly phone: string;
        readonly message: string;
      };
    };
  };
  readonly footer: {
    readonly about: string;
    readonly quickLinks: string;
    readonly services: string;
    readonly contact: string;
    readonly rights: string;
  };
}

/** Company-level facts that do not change by language. */
export interface CompanyProfile {
  readonly name: { readonly ar: string; readonly en: string };
  readonly phone: string;
  readonly phoneDisplay: string;
  readonly whatsapp: string;
  readonly email: string;
  readonly address: { readonly ar: string; readonly en: string };
  readonly hours: { readonly ar: string; readonly en: string };
  readonly mapUrl: string;
  readonly socials: readonly { readonly icon: IconName; readonly label: string; readonly url: string }[];
  readonly foundedYear: number;
}

/** A lead coming from the contact form. */
export interface ContactRequest {
  readonly name: string;
  readonly phone: string;
  readonly serviceId?: ServiceId;
  readonly message: string;
  readonly locale: Locale;
}
