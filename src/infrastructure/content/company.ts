import type { CompanyProfile } from '@/core/entities';

/**
 * ⚙️ Single source of truth for company contact data.
 * TODO(linkcom): replace the placeholder phone / email / address / social links with the real ones.
 */
export const companyProfile: CompanyProfile = {
  name: { ar: 'لينكوم', en: 'Linkcom' },
  phone: '+966593239191',
  phoneDisplay: '+966 59 323 9191',
  whatsapp: '966593239191', // international format, digits only
  email: 'info@linkcom.ps',
  address: { ar: 'المملكة العربية السعودية – الرياض – حي الروابي', en: 'Al Rawabi, Riyadh, Saudi Arabia' },
  hours: { ar: 'السبت – الخميس، 8 ص – 5 م', en: 'Sat – Thu, 8 AM – 5 PM' },
  mapUrl: 'https://maps.google.com',
  socials: [
    { icon: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61588973369179' },
    { icon: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/linkcom_tech/' },
  ],
  foundedYear: 2024,
};
