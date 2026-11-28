import type { ContentRepository, PreferenceStore } from '@/core/ports';
import { makeSubmitContactRequest, type SubmitContactRequest } from '@/application/useCases/submitContactRequest';
import { StaticContentRepository } from '@/infrastructure/repositories/StaticContentRepository';
import { WhatsAppContactGateway } from '@/infrastructure/gateways/WhatsAppContactGateway';
import { LocalPreferenceStore } from '@/infrastructure/storage/LocalPreferenceStore';

export interface Dependencies {
  readonly contentRepository: ContentRepository;
  readonly preferenceStore: PreferenceStore;
  readonly submitContactRequest: SubmitContactRequest;
}

/**
 * Composition root — the ONLY place that knows concrete implementations.
 * Everything else depends on the interfaces in `core/ports`.
 */
export function createContainer(): Dependencies {
  const contentRepository = new StaticContentRepository();
  const company = contentRepository.getCompanyProfile();
  const contactGateway = new WhatsAppContactGateway(company.whatsapp);

  return {
    contentRepository,
    preferenceStore: new LocalPreferenceStore(),
    submitContactRequest: makeSubmitContactRequest(contactGateway),
  };
}
