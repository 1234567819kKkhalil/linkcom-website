import type { CompanyProfile } from '@/core/entities';

/**
 * ⚙️ Single source of truth for company contact data.
 * TODO(linkcom): replace the placeholder phone / email / address / social links with the real ones.
 */
export const companyProfile: CompanyProfile = {
  name: { ar: 'لينكوم', en: 'Linkcom' },
  phone: '+970590000000',
  phoneDisplay: '+970 59 000 0000',
  whatsapp: '970590000000', // international format, digits only
  email: 'info@linkcom.ps',
  address: { ar: 'فلسطين', en: 'Palestine' },
  hours: { ar: 'السبت – الخميس، 9 ص – 6 م', en: 'Sat – Thu, 9 AM – 6 PM' },
  mapUrl: 'https://maps.google.com',
  socials: [
    { icon: 'facebook', label: 'Facebook', url: 'https://facebook.com' },
    { icon: 'instagram', label: 'Instagram', url: 'https://instagram.com' },
    { icon: 'linkedin', label: 'LinkedIn', url: 'https://linkedin.com' },
    { icon: 'x', label: 'X', url: 'https://x.com' },
    { icon: 'tiktok', label: 'TikTok', url: 'https://tiktok.com' },
  ],
  foundedYear: 2024,
};
