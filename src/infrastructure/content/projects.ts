import type { Locale, Project } from '@/core/entities';
import { photos } from './media';

/**
 * ⚠️ SAMPLE PROJECTS — placeholders until the real portfolio is added.
 * Replace each entry with a real project: title, client, description, cover photo and store/website links.
 * A project with `appStore` / `googlePlay` links shows the store buttons automatically.
 */
type LocalizedProject = Omit<Project, 'title' | 'client' | 'category' | 'summary' | 'description' | 'features' | 'cover'> & {
  readonly cover: string;
  readonly t: Record<
    Locale,
    Pick<Project, 'title' | 'client' | 'category' | 'summary' | 'description' | 'features'> & { readonly coverAlt: string }
  >;
};

const projects: readonly LocalizedProject[] = [
  {
    id: 'delivery-app',
    type: 'app',
    year: 2025,
    cover: photos.apps,
    tech: ['reactNative', 'nodejs', 'firebase', 'figma'],
    links: { appStore: 'https://apps.apple.com', googlePlay: 'https://play.google.com' },
    t: {
      ar: {
        title: 'تطبيق توصيل الطلبات',
        client: 'عميل تجريبي',
        category: 'توصيل وخدمات',
        summary: 'تطبيق متكامل لطلب وتتبع التوصيل لحظيًا مع تطبيق للسائقين ولوحة تحكم.',
        description:
          'منصة توصيل من ثلاثة أجزاء: تطبيق للعملاء لطلب الخدمة والدفع الإلكتروني، تطبيق للسائقين لاستلام الطلبات وتتبع المسار، ولوحة تحكم لإدارة الطلبات والتقارير.',
        features: ['تتبع مباشر على الخريطة', 'دفع إلكتروني آمن', 'إشعارات فورية', 'لوحة تحكم وتقارير'],
        coverAlt: 'يد تحمل هاتفًا ذكيًا عليه أيقونات تطبيقات',
      },
      en: {
        title: 'On-demand Delivery App',
        client: 'Sample client',
        category: 'Delivery & Services',
        summary: 'A complete ordering and live-tracking app with a driver app and an admin dashboard.',
        description:
          'A three-part platform: a customer app for ordering and online payments, a driver app for accepting jobs and route tracking, and a dashboard for managing orders and reports.',
        features: ['Live map tracking', 'Secure online payments', 'Instant notifications', 'Dashboard & reports'],
        coverAlt: 'Hand holding a smartphone with app icons',
      },
    },
  },
  {
    id: 'corporate-site',
    type: 'web',
    year: 2025,
    cover: photos.web,
    tech: ['react', 'nextjs', 'figma', 'seo'],
    links: { website: 'https://example.com' },
    t: {
      ar: {
        title: 'موقع شركة مقاولات',
        client: 'عميل تجريبي',
        category: 'موقع تعريفي',
        summary: 'موقع تعريفي ثنائي اللغة بتصميم عصري وسرعة عالية ومهيأ لمحركات البحث.',
        description:
          'موقع تعريفي لشركة مقاولات يعرض المشاريع والخدمات ويستقبل طلبات العملاء، بتصميم متجاوب بالكامل ولوحة تحكم لإدارة المحتوى.',
        features: ['عربي وإنجليزي', 'معرض مشاريع', 'نموذج طلب عرض سعر', 'تهيئة SEO'],
        coverAlt: 'مطور يبرمج موقعًا على حاسوب محمول',
      },
      en: {
        title: 'Construction Company Website',
        client: 'Sample client',
        category: 'Corporate website',
        summary: 'A fast, bilingual corporate website with a modern design, optimized for search.',
        description:
          'A corporate website for a construction company showcasing projects and services and collecting client requests, fully responsive with a content dashboard.',
        features: ['Arabic & English', 'Projects gallery', 'Quote request form', 'SEO optimized'],
        coverAlt: 'Developer coding a website on a laptop',
      },
    },
  },
  {
    id: 'erp-system',
    type: 'system',
    year: 2024,
    cover: photos.erp,
    tech: ['odoo', 'postgresql', 'aws'],
    links: {},
    t: {
      ar: {
        title: 'نظام ERP لشركة توزيع',
        client: 'عميل تجريبي',
        category: 'أنظمة ERP',
        summary: 'نظام متكامل للمبيعات والمخزون والمحاسبة والموارد البشرية.',
        description:
          'نظام تخطيط موارد يربط المستودعات والمبيعات والمحاسبة في مكان واحد، مع تقارير لحظية تساعد الإدارة على اتخاذ قرارات أسرع.',
        features: ['إدارة المخزون والفروع', 'فواتير ومحاسبة', 'رواتب وموارد بشرية', 'تقارير ولوحات بيانات'],
        coverAlt: 'فريق يعمل على تقارير ورسوم بيانية',
      },
      en: {
        title: 'ERP for a Distribution Company',
        client: 'Sample client',
        category: 'ERP systems',
        summary: 'An integrated system for sales, inventory, accounting and HR.',
        description:
          'An ERP that connects warehouses, sales and accounting in one place, with real-time reports that help management decide faster.',
        features: ['Inventory & branches', 'Invoicing & accounting', 'Payroll & HR', 'Reports & dashboards'],
        coverAlt: 'Team working on reports and charts',
      },
    },
  },
  {
    id: 'store-app',
    type: 'app',
    year: 2024,
    cover: photos.social,
    tech: ['flutter', 'laravel', 'firebase'],
    links: { appStore: 'https://apps.apple.com', googlePlay: 'https://play.google.com' },
    t: {
      ar: {
        title: 'تطبيق متجر إلكتروني',
        client: 'عميل تجريبي',
        category: 'تجارة إلكترونية',
        summary: 'تطبيق تسوّق سريع مع سلة ودفع إلكتروني وبرنامج ولاء للعملاء.',
        description:
          'تطبيق متجر لنظامي iOS و Android مرتبط بلوحة تحكم لإدارة المنتجات والطلبات والعروض، مع بوابات دفع وشحن.',
        features: ['سلة ودفع إلكتروني', 'عروض وكوبونات', 'برنامج نقاط', 'تتبع الشحنات'],
        coverAlt: 'هاتف ذكي يعرض تطبيقات التواصل الاجتماعي',
      },
      en: {
        title: 'E-commerce Store App',
        client: 'Sample client',
        category: 'E-commerce',
        summary: 'A fast shopping app with cart, online payments and a loyalty program.',
        description:
          'An iOS & Android store app connected to a dashboard for products, orders and offers, with payment and shipping integrations.',
        features: ['Cart & payments', 'Offers & coupons', 'Loyalty points', 'Shipment tracking'],
        coverAlt: 'Smartphone showing social media apps',
      },
    },
  },
  {
    id: 'clinic-platform',
    type: 'web',
    year: 2024,
    cover: photos.office,
    tech: ['react', 'nodejs', 'postgresql'],
    links: { website: 'https://example.com' },
    t: {
      ar: {
        title: 'منصة حجز مواعيد عيادات',
        client: 'عميل تجريبي',
        category: 'صحة',
        summary: 'منصة ويب لحجز المواعيد وإدارة ملفات المرضى والتذكيرات.',
        description:
          'منصة تتيح للمرضى حجز المواعيد أونلاين، وللعيادة إدارة الأطباء والجداول وملفات المرضى، مع رسائل تذكير تلقائية.',
        features: ['حجز أونلاين', 'جداول الأطباء', 'ملفات المرضى', 'تذكير SMS وواتساب'],
        coverAlt: 'فريق عمل في مكتب حديث',
      },
      en: {
        title: 'Clinic Booking Platform',
        client: 'Sample client',
        category: 'Healthcare',
        summary: 'A web platform for appointments, patient records and reminders.',
        description:
          'Patients book appointments online while the clinic manages doctors, schedules and patient records, with automatic reminders.',
        features: ['Online booking', 'Doctor schedules', 'Patient records', 'SMS & WhatsApp reminders'],
        coverAlt: 'Team working in a modern office',
      },
    },
  },
  {
    id: 'marketing-campaign',
    type: 'web',
    year: 2025,
    cover: photos.marketing,
    tech: ['metaAds', 'googleAds', 'tiktokAds', 'seo'],
    links: {},
    t: {
      ar: {
        title: 'حملة تسويق رقمي لعلامة تجارية',
        client: 'عميل تجريبي',
        category: 'تسويق إلكتروني',
        summary: 'استراتيجية وحملات إعلانية متكاملة مع صفحة هبوط وتقارير أداء.',
        description:
          'إدارة كاملة للهوية الرقمية: خطة محتوى، حملات على Meta و Google و TikTok، صفحة هبوط مخصصة، وتقارير أداء دورية.',
        features: ['خطة محتوى', 'حملات إعلانية', 'صفحة هبوط', 'تقارير أداء'],
        coverAlt: 'يد تشير إلى رسوم بيانية تسويقية',
      },
      en: {
        title: 'Digital Marketing Campaign',
        client: 'Sample client',
        category: 'Digital marketing',
        summary: 'Full strategy and ad campaigns with a landing page and performance reports.',
        description:
          'End-to-end digital presence: content plan, Meta, Google and TikTok campaigns, a custom landing page and regular performance reports.',
        features: ['Content plan', 'Ad campaigns', 'Landing page', 'Performance reports'],
        coverAlt: 'Hand pointing at marketing charts',
      },
    },
  },
];

export function getProjects(locale: Locale): Project[] {
  return projects.map(({ t, cover, ...rest }) => {
    const { coverAlt, ...text } = t[locale];
    return { ...rest, ...text, cover: { src: cover, alt: coverAlt } };
  });
}
