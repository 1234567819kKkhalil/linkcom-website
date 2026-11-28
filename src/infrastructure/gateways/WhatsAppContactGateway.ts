import type { ContactRequest, SiteContent } from '@/core/entities';
import type { ContactGateway, ContactResult } from '@/core/ports';

/**
 * Delivers a lead by opening a pre-filled WhatsApp conversation.
 * Zero backend needed. To move to an API/email service later, add another
 * ContactGateway implementation and swap it in `app/di/container.ts`.
 */
export class WhatsAppContactGateway implements ContactGateway {
  constructor(
    private readonly whatsappNumber: string,
    private readonly opener: (url: string) => void = (url) => window.open(url, '_blank', 'noopener,noreferrer'),
  ) {}

  async send(request: ContactRequest, content: SiteContent): Promise<ContactResult> {
    try {
      this.opener(this.buildUrl(request, content));
      return { ok: true };
    } catch (error) {
      return { ok: false, reason: error instanceof Error ? error.message : 'unknown' };
    }
  }

  buildUrl(request: ContactRequest, content: SiteContent): string {
    const { form } = content.contact;
    const service = content.services.items.find((s) => s.id === request.serviceId)?.title;
    const lines = [
      `*${content.common.cta}*`,
      `${form.name}: ${request.name.trim()}`,
      `${form.phone}: ${request.phone.trim()}`,
      service ? `${form.service}: ${service}` : null,
      '',
      request.message.trim(),
    ].filter((line): line is string => line !== null);

    return `https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
  }
}
