import type { BrandLogo } from '@/core/entities';

/**
 * Client & partner logo walls.
 *
 * ⚠️ Only add organisations that really are Linkcom's clients / partners.
 * Each section stays hidden while its list is empty.
 *
 * How to add a logo:
 *   1. Put the file in public/clients/ (or public/partners/), e.g. public/clients/acme.png
 *   2. Add an entry: { name: 'ACME', logo: '/clients/acme.png', url: 'https://acme.com' }
 */
export const clientLogos: readonly BrandLogo[] = [];

export const partnerLogos: readonly BrandLogo[] = [];
